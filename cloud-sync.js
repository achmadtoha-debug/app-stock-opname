(function () {
  // =========================================================================
  // TEMPEL 2 KUNCI SUPABASE ANDA DI BARIS BAWAH INI (DI DALAM TANDA PETIK)
  // =========================================================================
  const SUPABASE_URL = 'https://txapdcspxdrehenosycu.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_AOqLoNqOomsVAAcuA8IwWw_lMv-9GY2';
  // =========================================================================

  const STORAGE_KEY = 'si_opname_persediaan_v1';
  const COLLECTIONS = ['barang', 'transaksi', 'sesi_opname', 'detail_opname'];

  let sb = null;
  let currentUser = null;
  let realtimeChannel = null;
  let isApplyingRemote = false;
  let isPushing = false;
  let hasPendingPush = false;
  let pushTimer = null;
  let lastSyncTime = null;
  let syncStatus = 'offline'; // 'offline' | 'syncing' | 'online' | 'error'
  let snapshotMap = new Map(); // "collection:item_id" -> JSON string

  function isConfigured() {
    return (
      SUPABASE_URL.startsWith('https://') &&
      !SUPABASE_URL.includes('TEMPEL_') &&
      SUPABASE_ANON_KEY.length > 20 &&
      !SUPABASE_ANON_KEY.includes('TEMPEL_')
    );
  }

  function buildSnapshotFromState(data) {
    const map = new Map();
    const prof = data.profile || {};
    const syncedProfile = {
      instansi: prof.instansi || 'Instansi Pemerintahan',
      operator: prof.operator || 'Pembantu Pengurus Barang',
      supervisor: prof.supervisor || 'Pengurus Barang / Atasan'
    };
    map.set('profile:main', JSON.stringify(syncedProfile));

    for (const col of COLLECTIONS) {
      const list = Array.isArray(data[col]) ? data[col] : [];
      for (const item of list) {
        if (!item || !item.id) continue;
        map.set(`${col}:${item.id}`, JSON.stringify(item));
      }
    }
    return map;
  }

  function stateFromRows(rows) {
    const current = DB.getData();
    const next = {
      profile: {
        instansi: current.profile?.instansi || 'Instansi Pemerintahan',
        operator: current.profile?.operator || 'Pembantu Pengurus Barang',
        supervisor: current.profile?.supervisor || 'Pengurus Barang / Atasan',
        activeRole: current.profile?.activeRole || 'OPERATOR' // peran tetap lokal per perangkat
      },
      barang: [],
      transaksi: [],
      sesi_opname: [],
      detail_opname: []
    };

    for (const row of rows) {
      if (row.collection === 'profile' && row.item_id === 'main' && row.payload) {
        next.profile.instansi = row.payload.instansi || next.profile.instansi;
        next.profile.operator = row.payload.operator || next.profile.operator;
        next.profile.supervisor = row.payload.supervisor || next.profile.supervisor;
      } else if (COLLECTIONS.includes(row.collection) && row.payload) {
        next[row.collection].push(row.payload);
      }
    }

    next.transaksi.sort((a, b) =>
      String(b.tanggal_transaksi || '').localeCompare(String(a.tanggal_transaksi || ''))
    );
    next.sesi_opname.sort((a, b) =>
      String(b.created_at || '').localeCompare(String(a.created_at || ''))
    );

    return next;
  }

  function applyLocalStateSilently(nextState) {
    isApplyingRemote = true;
    try {
      DB.saveData(nextState);
      snapshotMap = buildSnapshotFromState(nextState);
      DB.refreshAll();
    } finally {
      isApplyingRemote = false;
    }
  }

  function updateStatusUI(status, detailText = '') {
    syncStatus = status;
    const labels = {
      online: { text: 'Cloud Real-Time', dot: 'bg-emerald-400', badge: 'bg-emerald-100 text-emerald-800' },
      syncing: { text: 'Menyinkronkan...', dot: 'bg-amber-400 animate-pulse', badge: 'bg-amber-100 text-amber-800' },
      error: { text: 'Gangguan Sync', dot: 'bg-red-500', badge: 'bg-red-100 text-red-800' },
      offline: { text: 'Mode Offline', dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-700' }
    };
    const cfg = labels[status] || labels.offline;

    const deskDot = document.getElementById('cloud-dot-desktop');
    const deskText = document.getElementById('cloud-text-desktop');
    const mobDot = document.getElementById('cloud-dot-mobile');
    const cardBadge = document.getElementById('cloud-card-badge');
    const cardMeta = document.getElementById('cloud-card-meta');

    if (deskDot) deskDot.className = `w-2 h-2 rounded-full shrink-0 ${cfg.dot}`;
    if (deskText) deskText.textContent = cfg.text;
    if (mobDot) mobDot.className = `w-2 h-2 rounded-full ${cfg.dot}`;
    if (cardBadge) {
      cardBadge.className = `px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.badge}`;
      cardBadge.textContent = cfg.text;
    }
    if (cardMeta) {
      const emailInfo = currentUser ? `Akun: ${currentUser.email}` : 'Belum login ke server pusat';
      const timeInfo = lastSyncTime ? ` • Terakhir sinkron: ${DB.formatDate(lastSyncTime)}` : '';
      cardMeta.textContent = detailText || `${emailInfo}${timeInfo}`;
    }
  }

  // ==================== PULL, PUSH & REALTIME ====================

  async function fetchAllRows() {
    const allRows = [];
    const pageSize = 1000;
    let from = 0;

    while (true) {
      const { data, error } = await sb
        .from('sync_store')
        .select('collection, item_id, payload, updated_at')
        .range(from, from + pageSize - 1);

      if (error) throw error;
      if (!data || data.length === 0) break;
      allRows.push(...data);
      if (data.length < pageSize) break;
      from += pageSize;
    }

    return allRows;
  }

  async function initialSync() {
    if (!sb || !currentUser) return;
    updateStatusUI('syncing');

    try {
      const rows = await fetchAllRows();
      const localData = DB.getData();
      const localHasData =
        localData.barang.length > 0 ||
        localData.transaksi.length > 0 ||
        localData.sesi_opname.length > 0;

      if (rows.length === 0 && localHasData) {
        // Server pusat masih kosong, unggah seluruh data lokal perangkat pertama
        snapshotMap = new Map();
        await pushDiffToCloud(true);
        DB.toast('Data lokal berhasil diunggah ke Server Pusat.', 'info');
      } else if (rows.length > 0) {
        const mergedState = stateFromRows(rows);
        applyLocalStateSilently(mergedState);
      } else {
        snapshotMap = buildSnapshotFromState(localData);
      }

      lastSyncTime = new Date().toISOString();
      updateStatusUI('online');
      subscribeRealtime();
    } catch (err) {
      updateStatusUI('error', err?.message || 'Gagal sinkronisasi awal.');
      DB.toast(`Gagal terhubung ke server: ${err?.message || 'Cek koneksi'}`, 'error');
    }
  }

  async function pullFromCloud(silent = false) {
    if (!sb || !currentUser) return;
    if (!silent) updateStatusUI('syncing');

    try {
      const rows = await fetchAllRows();
      if (rows.length > 0 || snapshotMap.size > 0) {
        const mergedState = stateFromRows(rows);
        applyLocalStateSilently(mergedState);
      }
      lastSyncTime = new Date().toISOString();
      updateStatusUI('online');
      if (!silent) DB.toast('Data berhasil disegarkan dari Server Pusat.');
    } catch (err) {
      updateStatusUI('error', err?.message || 'Gagal mengambil data.');
      if (!silent) DB.toast('Gagal menyegarkan data dari server.', 'error');
    }
  }

  async function pushDiffToCloud(forceAll = false) {
    if (!sb || !currentUser) return;
    if (isPushing) {
      hasPendingPush = true;
      return;
    }

    isPushing = true;
    updateStatusUI('syncing');

    try {
      const currentMap = buildSnapshotFromState(DB.getData());
      const toUpsert = [];
      const toDelete = [];
      const nowIso = new Date().toISOString();

      for (const [key, jsonStr] of currentMap.entries()) {
        if (forceAll || snapshotMap.get(key) !== jsonStr) {
          const sep = key.indexOf(':');
          const collection = key.slice(0, sep);
          const item_id = key.slice(sep + 1);
          toUpsert.push({
            collection,
            item_id,
            payload: JSON.parse(jsonStr),
            updated_at: nowIso
          });
        }
      }

      for (const key of snapshotMap.keys()) {
        if (!currentMap.has(key)) {
          const sep = key.indexOf(':');
          toDelete.push({
            collection: key.slice(0, sep),
            item_id: key.slice(sep + 1)
          });
        }
      }

      // Kirim upsert per 100 baris agar tetap ringan
      for (let i = 0; i < toUpsert.length; i += 100) {
        const chunk = toUpsert.slice(i, i + 100);
        const { error } = await sb
          .from('sync_store')
          .upsert(chunk, { onConflict: 'collection,item_id' });
        if (error) throw error;
      }

      for (const item of toDelete) {
        const { error } = await sb
          .from('sync_store')
          .delete()
          .eq('collection', item.collection)
          .eq('item_id', item.item_id);
        if (error) throw error;
      }

      snapshotMap = currentMap;
      lastSyncTime = new Date().toISOString();
      updateStatusUI('online');
    } catch (err) {
      updateStatusUI('error', err?.message || 'Gagal mengirim perubahan.');
      DB.toast('Perubahan tersimpan lokal, tetapi gagal kirim ke server.', 'warning');
    } finally {
      isPushing = false;
      if (hasPendingPush) {
        hasPendingPush = false;
        setTimeout(() => pushDiffToCloud(false), 300);
      }
    }
  }

  function schedulePush() {
    if (!sb || !currentUser || isApplyingRemote) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => pushDiffToCloud(false), 350);
  }

  function subscribeRealtime() {
    if (!sb || !currentUser) return;
    if (realtimeChannel) {
      sb.removeChannel(realtimeChannel);
      realtimeChannel = null;
    }

    realtimeChannel = sb
      .channel('si-opname-sync-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'sync_store' },
        (ev) => handleRealtimeEvent(ev)
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          updateStatusUI('online');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          updateStatusUI('error', 'Koneksi real-time terputus, mencoba sambung ulang...');
        }
      });
  }

  function handleRealtimeEvent(ev) {
    const eventType = ev.eventType;
    const row = eventType === 'DELETE' ? ev.old : ev.new;
    if (!row || !row.collection || !row.item_id) return;

    const key = `${row.collection}:${row.item_id}`;
    if (eventType !== 'DELETE') {
      const incomingStr = JSON.stringify(row.payload);
      if (snapshotMap.get(key) === incomingStr) {
        // Perubahan berasal dari perangkat ini sendiri, abaikan agar tidak dobel
        return;
      }
    } else if (!snapshotMap.has(key)) {
      return;
    }

    const current = DB.getData();
    const next = {
      profile: { ...current.profile },
      barang: [...current.barang],
      transaksi: [...current.transaksi],
      sesi_opname: [...current.sesi_opname],
      detail_opname: [...current.detail_opname]
    };

    if (row.collection === 'profile' && row.item_id === 'main' && row.payload) {
      next.profile.instansi = row.payload.instansi || next.profile.instansi;
      next.profile.operator = row.payload.operator || next.profile.operator;
      next.profile.supervisor = row.payload.supervisor || next.profile.supervisor;
    } else if (COLLECTIONS.includes(row.collection)) {
      const list = next[row.collection];
      const idx = list.findIndex((it) => it.id === row.item_id);

      if (eventType === 'DELETE') {
        if (idx !== -1) list.splice(idx, 1);
      } else if (row.payload) {
        if (idx !== -1) list[idx] = row.payload;
        else list.unshift(row.payload);
      }

      if (row.collection === 'transaksi') {
        next.transaksi.sort((a, b) =>
          String(b.tanggal_transaksi || '').localeCompare(String(a.tanggal_transaksi || ''))
        );
      } else if (row.collection === 'sesi_opname') {
        next.sesi_opname.sort((a, b) =>
          String(b.created_at || '').localeCompare(String(a.created_at || ''))
        );
      }
    }

    applyLocalStateSilently(next);
    lastSyncTime = new Date().toISOString();
    updateStatusUI('online');

    // Notifikasi real-time saat HP mencatat transaksi baru dan terbaca di Komputer
    if (eventType === 'INSERT' && row.collection === 'transaksi' && row.payload) {
      const trx = row.payload;
      const brg = next.barang.find((b) => b.id === trx.barang_id);
      const qtyStr = trx.jumlah > 0 ? `+${trx.jumlah}` : `${trx.jumlah}`;
      DB.toast(
        `Update Real-Time: ${brg ? brg.nama_barang : 'Barang'} (${trx.jenis_transaksi} ${qtyStr})`,
        'info'
      );
    }
  }

  // ==================== AUTENTIKASI & UI ====================

  function injectUI() {
    // 1. Indikator Cloud di Sidebar Desktop
    const roleDesktop = document.getElementById('btn-toggle-role-desktop');
    if (roleDesktop && !document.getElementById('cloud-status-desktop')) {
      const box = document.createElement('div');
      box.id = 'cloud-status-desktop';
      box.className = 'mb-3';
      box.innerHTML = `
        <button type="button" onclick="CloudSync.onBadgeClick()" class="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs transition">
          <span class="flex items-center gap-2 min-w-0">
            <span id="cloud-dot-desktop" class="w-2 h-2 rounded-full bg-slate-400 shrink-0"></span>
            <span id="cloud-text-desktop" class="truncate text-slate-200 font-medium">Mode Offline</span>
          </span>
          <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-slate-400 shrink-0"></i>
        </button>
      `;
      roleDesktop.parentElement?.insertBefore(box, roleDesktop.parentElement.firstChild);
    }

    // 2. Indikator Cloud di Header Mobile
    const mobHeader = document.querySelector('header.md\\:hidden');
    if (mobHeader && !document.getElementById('cloud-status-mobile')) {
      const roleBtn = mobHeader.querySelector('button[onclick*="toggleRole"]');
      if (roleBtn) {
        const wrap = document.createElement('div');
        wrap.className = 'flex items-center gap-1.5 shrink-0';
        roleBtn.parentElement?.insertBefore(wrap, roleBtn);

        const cloudBtn = document.createElement('button');
        cloudBtn.id = 'cloud-status-mobile';
        cloudBtn.type = 'button';
        cloudBtn.title = 'Status Sinkronisasi Cloud';
        cloudBtn.onclick = () => window.CloudSync.onBadgeClick();
        cloudBtn.className =
          'px-2 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs flex items-center gap-1.5';
        cloudBtn.innerHTML = `
          <span id="cloud-dot-mobile" class="w-2 h-2 rounded-full bg-slate-400"></span>
          <i data-lucide="cloud" class="w-3.5 h-3.5 text-slate-200"></i>
        `;
        wrap.appendChild(cloudBtn);
        wrap.appendChild(roleBtn);
      }
    }

    // 3. Kartu Status Server Pusat di halaman Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('cloud-settings-card')) {
      const card = document.createElement('div');
      card.id = 'cloud-settings-card';
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3';
      card.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-semibold text-slate-900">Sinkronisasi Server Pusat (HP ↔ Komputer)</h3>
            <p id="cloud-card-meta" class="text-xs text-slate-500 mt-0.5">Memeriksa koneksi...</p>
          </div>
          <span id="cloud-card-badge" class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">Mode Offline</span>
        </div>
        <div class="flex flex-wrap gap-2 pt-1">
          <button type="button" onclick="CloudSync.pullNow()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Sinkronkan Sekarang
          </button>
          <button type="button" onclick="CloudSync.forceUploadLocal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold rounded-lg">
            <i data-lucide="cloud-upload" class="w-3.5 h-3.5"></i> Unggah Ulang Data Lokal
          </button>
          <button id="btn-cloud-auth-action" type="button" onclick="CloudSync.openLoginOrLogout()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-lg">
            <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Keluar Akun
          </button>
        </div>
      `;
      const headerDiv = pagePengaturan.firstElementChild;
      if (headerDiv) headerDiv.insertAdjacentElement('afterend', card);
    }

    // 4. Modal Login Akun Supabase
    if (!document.getElementById('modal-cloud-login')) {
      const modal = document.createElement('div');
      modal.id = 'modal-cloud-login';
      modal.className =
        'no-print hidden fixed inset-0 z-[70] bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
          <div class="text-center space-y-1">
            <div class="w-12 h-12 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center mx-auto mb-2">
              <i data-lucide="boxes" class="w-6 h-6"></i>
            </div>
            <h2 class="text-lg font-bold text-slate-900">Masuk SI-OPNAME</h2>
            <p class="text-xs text-slate-500">Login dengan akun yang sama di HP dan Komputer agar stok langsung tersinkron otomatis.</p>
          </div>

          <div id="cloud-login-error" class="hidden p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"></div>

          <form onsubmit="CloudSync.handleLogin(event)" class="space-y-3">
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Email Akun</label>
              <input id="cloud-email" type="email" required placeholder="nama@instansi.go.id" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" />
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Password</label>
              <input id="cloud-password" type="password" required placeholder="••••••••" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" />
            </div>
            <button id="btn-cloud-login-submit" type="submit" class="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition">
              Masuk & Sinkronkan
            </button>
          </form>

          <div class="text-center pt-1">
            <button type="button" onclick="CloudSync.closeLoginModal()" class="text-xs text-slate-400 hover:text-slate-600 underline">
              Lanjutkan Mode Offline (tanpa sinkron)
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function updateAuthButton() {
    const btn = document.getElementById('btn-cloud-auth-action');
    if (!btn) return;
    if (currentUser) {
      btn.className =
        'inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-lg';
      btn.innerHTML = '<i data-lucide="log-out" class="w-3.5 h-3.5"></i> Keluar Akun';
    } else {
      btn.className =
        'inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg';
      btn.innerHTML = '<i data-lucide="log-in" class="w-3.5 h-3.5"></i> Login Server Pusat';
    }
    if (window.lucide) lucide.createIcons();
  }

  function openLoginModal() {
    document.getElementById('cloud-login-error')?.classList.add('hidden');
    document.getElementById('modal-cloud-login')?.classList.remove('hidden');
    setTimeout(() => document.getElementById('cloud-email')?.focus(), 80);
  }

  function closeLoginModal() {
    document.getElementById('modal-cloud-login')?.classList.add('hidden');
  }

  async function handleLogin(event) {
    event.preventDefault();
    if (!sb) return;
    const email = document.getElementById('cloud-email')?.value.trim();
    const password = document.getElementById('cloud-password')?.value || '';
    const errBox = document.getElementById('cloud-login-error');
    const submitBtn = document.getElementById('btn-cloud-login-submit');

    errBox?.classList.add('hidden');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Memeriksa akun...';
    }

    try {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      currentUser = data.user;
      closeLoginModal();
      updateAuthButton();
      DB.toast(`Berhasil masuk sebagai ${currentUser.email}`);
      await initialSync();
    } catch (err) {
      if (errBox) {
        errBox.textContent =
          err?.message === 'Invalid login credentials'
            ? 'Email atau password salah. Periksa kembali akun yang dibuat di Supabase.'
            : err?.message || 'Gagal masuk ke server.';
        errBox.classList.remove('hidden');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Masuk & Sinkronkan';
      }
    }
  }

  async function logout() {
    if (!sb || !currentUser) return;
    if (!confirm(`Keluar dari akun ${currentUser.email} pada perangkat ini?`)) return;
    if (realtimeChannel) {
      sb.removeChannel(realtimeChannel);
      realtimeChannel = null;
    }
    await sb.auth.signOut();
    currentUser = null;
    updateAuthButton();
    updateStatusUI('offline');
    DB.toast('Berhasil keluar dari akun server pusat.', 'info');
    openLoginModal();
  }

  function onBadgeClick() {
    if (!isConfigured()) {
      DB.toast('Kunci Supabase belum ditempel di file cloud-sync.js.', 'warning');
      return;
    }
    if (!currentUser) {
      openLoginModal();
    } else {
      pullFromCloud(false);
    }
  }

  function openLoginOrLogout() {
    if (currentUser) logout();
    else openLoginModal();
  }

  async function forceUploadLocal() {
    if (!currentUser) {
      openLoginModal();
      return;
    }
    if (
      !confirm(
        'Unggah seluruh data yang ada di perangkat ini ke Server Pusat sekarang?\n(Gunakan jika ada data yang belum terkirim.)'
      )
    ) {
      return;
    }
    snapshotMap = new Map();
    await pushDiffToCloud(true);
    DB.toast('Seluruh data lokal berhasil disinkronkan ke Server Pusat.');
  }

  // ==================== INISIALISASI ====================

  async function boot() {
    injectUI();

    // Pantau setiap penyimpanan localStorage dari seluruh modul aplikasi
    const origSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      origSetItem.apply(this, arguments);
      if (this === window.localStorage && key === STORAGE_KEY && !isApplyingRemote) {
        schedulePush();
      }
    };

    if (!isConfigured()) {
      updateStatusUI('offline', 'Kunci Supabase belum diisi di cloud-sync.js');
      updateAuthButton();
      return;
    }

    if (!window.supabase || !window.supabase.createClient) {
      updateStatusUI('error', 'Library Supabase belum termuat. Coba refresh halaman.');
      return;
    }

    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // Segarkan otomatis saat layar HP dibuka kembali atau internet nyambung lagi
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && currentUser) {
        pullFromCloud(true);
      }
    });
    window.addEventListener('online', () => {
      if (currentUser) {
        pushDiffToCloud(false).then(() => pullFromCloud(true));
      }
    });

    const { data } = await sb.auth.getSession();
    if (data?.session?.user) {
      currentUser = data.session.user;
      updateAuthButton();
      await initialSync();
    } else {
      updateAuthButton();
      updateStatusUI('offline', 'Silakan login agar data HP & Komputer tersinkron.');
      openLoginModal();
    }
  }

  window.CloudSync = {
    handleLogin,
    openLoginModal,
    closeLoginModal,
    openLoginOrLogout,
    onBadgeClick,
    pullNow: () => pullFromCloud(false),
    forceUploadLocal
  };

  document.addEventListener('DOMContentLoaded', boot);
})();
