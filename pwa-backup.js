(function () {
  const BACKUP_META_KEY = 'si_opname_backup_meta_v1';
  const CATALOG_CACHE_NAME = 'si-opname-catalog-v1';
  const SHELL_CACHE_PREFIX = 'si-opname-cache-';
  const SNOOZE_DAYS = 3;

  const DEFAULT_BACKUP_META = {
    enabled: true,
    intervalDays: 30, // 7 | 14 | 30 | 90
    warnPeriodEnd: true,
    lastBackupAt: '',
    lastBackupFile: '',
    snoozeUntil: '',
    catalogCachedAt: '',
    catalogBytes: 0
  };

  let deferredInstallPrompt = null;
  let swRegistration = null;
  let swUpdateAvailable = false;
  let bannerDismissedSession = false;
  let isRendering = false;
  let cacheStatus = {
    swActive: false,
    catalogCached: false,
    catalogBytes: 0,
    shellCount: 0,
    checked: false
  };

  // ==================== META & PENYIMPANAN LOKAL ====================

  function loadMeta() {
    try {
      const raw = localStorage.getItem(BACKUP_META_KEY);
      if (!raw) return { ...DEFAULT_BACKUP_META };
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_BACKUP_META, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
    } catch {
      return { ...DEFAULT_BACKUP_META };
    }
  }

  function saveMeta(partial) {
    const next = { ...loadMeta(), ...partial };
    try {
      localStorage.setItem(BACKUP_META_KEY, JSON.stringify(next));
    } catch {
      // Abaikan bila quota penuh
    }
    return next;
  }

  function recordBackupDone(filename) {
    saveMeta({
      lastBackupAt: new Date().toISOString(),
      lastBackupFile: filename || 'backup.json',
      snoozeUntil: ''
    });
    bannerDismissedSession = false;
    renderDashboardBanner();
    renderSettingsCard();
  }

  function estimateLocalStorageUsage() {
    let totalChars = 0;
    let mainChars = 0;
    let keysCount = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        const v = localStorage.getItem(k) || '';
        const len = k.length + v.length;
        totalChars += len;
        keysCount++;
        if (v.length > mainChars) mainChars = v.length;
      }
    } catch {
      return { bytes: 0, mb: 0, pct: 0, keysCount: 0 };
    }
    // JS string UTF-16 disimpan ~2 byte per karakter di sebagian besar browser
    const approxBytes = totalChars * 2;
    const quotaBytes = 5 * 1024 * 1024; // estimasi umum 5 MB
    const pct = Math.min(100, (approxBytes / quotaBytes) * 100);
    return {
      bytes: approxBytes,
      kb: Math.round(approxBytes / 1024),
      mb: approxBytes / (1024 * 1024),
      pct,
      keysCount
    };
  }

  function formatBytes(bytes) {
    const b = Number(bytes || 0);
    if (b <= 0) return '0 KB';
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / (1024 * 1024)).toFixed(2)} MB`;
  }

  function formatWaktuId(iso) {
    if (!iso) return 'Belum pernah';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return 'Belum pernah';
    const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mi}`;
  }

  function isStandaloneMode() {
    return (
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  // ==================== EVALUASI PENGINGAT BACKUP ====================

  function evaluateBackupReminder() {
    const meta = loadMeta();
    const now = Date.now();
    const nowDate = new Date(now);
    const data = DB.getData?.() || {};
    const hasData = (data.barang || []).length > 0 || (data.transaksi || []).length > 0;

    if (!meta.enabled || !hasData) {
      return { shouldRemind: false, reason: '', daysSince: null, isPeriodEnd: false, meta };
    }

    if (meta.snoozeUntil) {
      const snoozeMs = new Date(meta.snoozeUntil).getTime();
      if (Number.isFinite(snoozeMs) && snoozeMs > now) {
        return { shouldRemind: false, reason: '', daysSince: null, isPeriodEnd: false, meta };
      }
    }

    let daysSince = null;
    if (meta.lastBackupAt) {
      const lastMs = new Date(meta.lastBackupAt).getTime();
      if (Number.isFinite(lastMs)) {
        daysSince = Math.max(0, Math.floor((now - lastMs) / (24 * 60 * 60 * 1000)));
      }
    }

    // Deteksi 14 hari terakhir triwulan (Mar/Jun/Sep/Des) untuk pengingat opname & tutup buku
    const month = nowDate.getMonth(); // 2=Mar, 5=Jun, 8=Sep, 11=Des
    const day = nowDate.getDate();
    const lastDayOfMonth = new Date(nowDate.getFullYear(), month + 1, 0).getDate();
    const isQuarterEndMonth = month === 2 || month === 5 || month === 8 || month === 11;
    const daysLeftInQuarter = lastDayOfMonth - day;
    const isNearQuarterEnd = meta.warnPeriodEnd && isQuarterEndMonth && daysLeftInQuarter <= 14;

    if (daysSince === null) {
      return {
        shouldRemind: true,
        severity: isNearQuarterEnd ? 'HIGH' : 'NORMAL',
        reason: isNearQuarterEnd
          ? `Menjelang akhir ${month === 11 ? 'tahun' : 'triwulan'} (${daysLeftInQuarter} hari lagi) dan belum ada catatan unduh backup .json di perangkat ini.`
          : 'Belum ada cadangan (.json) yang tercatat di perangkat ini. Sebaiknya unduh 1 file cadangan untuk arsip aman.',
        daysSince,
        isPeriodEnd: isNearQuarterEnd,
        meta
      };
    }

    if (daysSince >= Number(meta.intervalDays || 30)) {
      return {
        shouldRemind: true,
        severity: 'HIGH',
        reason: `Cadangan terakhir dibuat ${daysSince} hari yang lalu (jadwal pengingat: setiap ${meta.intervalDays} hari).`,
        daysSince,
        isPeriodEnd: isNearQuarterEnd,
        meta
      };
    }

    if (isNearQuarterEnd && daysSince >= 7) {
      return {
        shouldRemind: true,
        severity: 'NORMAL',
        reason: `Mendekati tutup ${month === 11 ? 'tahun anggaran' : 'triwulan'} (${daysLeftInQuarter} hari lagi). Backup terakhir berumur ${daysSince} hari.`,
        daysSince,
        isPeriodEnd: true,
        meta
      };
    }

    return { shouldRemind: false, reason: '', daysSince, isPeriodEnd: isNearQuarterEnd, meta };
  }

  // ==================== BACKUP PENUH (.JSON) ====================

  function downloadFullBackup() {
    try {
      const data = DB.getData();
      const d = new Date();
      const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const filename = `BACKUP-SI-OPNAME-${stamp}.json`;
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);

      recordBackupDone(filename);
      DB.toast(`Cadangan penuh berhasil diunduh: ${filename}`);
    } catch (err) {
      DB.toast(`Gagal membuat cadangan: ${err?.message || 'terjadi kesalahan'}`, 'error');
    }
  }

  function snoozeReminder() {
    const until = new Date(Date.now() + SNOOZE_DAYS * 24 * 60 * 60 * 1000).toISOString();
    saveMeta({ snoozeUntil: until });
    renderDashboardBanner();
    DB.toast(`Pengingat backup ditunda ${SNOOZE_DAYS} hari.`, 'info');
  }

  function dismissBannerSession() {
    bannerDismissedSession = true;
    renderDashboardBanner();
  }

  function updateReminderOption(key, val) {
    if (key === 'enabled') saveMeta({ enabled: Boolean(val) });
    else if (key === 'warnPeriodEnd') saveMeta({ warnPeriodEnd: Boolean(val) });
    else if (key === 'intervalDays') saveMeta({ intervalDays: Math.max(1, Math.min(365, Number(val) || 30)) });
    renderDashboardBanner();
    renderSettingsCard();
    DB.toast('Pengaturan pengingat backup disimpan.', 'info');
  }

  // ==================== SERVICE WORKER & CACHE KATALOG ====================

  async function inspectCacheStatus() {
    if (!('caches' in window)) {
      cacheStatus = { swActive: false, catalogCached: false, catalogBytes: 0, shellCount: 0, checked: true };
      renderSettingsCard();
      return;
    }

    let catalogCached = false;
    let catalogBytes = 0;
    let shellCount = 0;
    try {
      const catCache = await caches.open(CATALOG_CACHE_NAME);
      const catKeys = await catCache.keys();
      for (const req of catKeys) {
        if (req.url.includes('nusp-katalog.json')) {
          catalogCached = true;
          const resp = await catCache.match(req);
          if (resp) {
            const cl = Number(resp.headers.get('content-length') || 0);
            if (cl > 0) {
              catalogBytes = cl;
            } else {
              const metaBytes = Number(loadMeta().catalogBytes || 0);
              catalogBytes = metaBytes > 0 ? metaBytes : (await resp.clone().blob()).size;
            }
          }
          break;
        }
      }

      const allKeys = await caches.keys();
      for (const k of allKeys) {
        if (k.startsWith(SHELL_CACHE_PREFIX)) {
          const c = await caches.open(k);
          shellCount += (await c.keys()).length;
        }
      }
    } catch {
      // Abaikan bila browser membatasi Cache API (mode incognito lama)
    }

    cacheStatus = {
      swActive: Boolean(navigator.serviceWorker && navigator.serviceWorker.controller),
      catalogCached,
      catalogBytes,
      shellCount,
      checked: true
    };
    renderSettingsCard();
  }

  async function warmCatalogCache(forceReload = false) {
    if (!('caches' in window)) {
      if (forceReload) DB.toast('Browser ini belum mendukung Cache offline.', 'warning');
      return;
    }

    try {
      const catCache = await caches.open(CATALOG_CACHE_NAME);
      if (!forceReload) {
        const existing = await catCache.match('./nusp-katalog.json');
        if (existing) {
          await inspectCacheStatus();
          return;
        }
      }

      if (forceReload) DB.toast('Mengunduh & menyimpan katalog NUSP ke cache...', 'info');
      const resp = await fetch('./nusp-katalog.json', { cache: forceReload ? 'reload' : 'default' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      const blob = await resp.clone().blob();
      await catCache.put('./nusp-katalog.json', resp);
      saveMeta({ catalogCachedAt: new Date().toISOString(), catalogBytes: blob.size });
      await inspectCacheStatus();

      if (forceReload) {
        DB.toast(`Katalog NUSP tersimpan di cache offline (${formatBytes(blob.size)}).`);
      }
    } catch (err) {
      if (forceReload) {
        DB.toast(`Gagal menyimpan cache katalog: ${err?.message || 'file belum tersedia'}`, 'warning');
      }
    }
  }

  async function clearAllAppCache() {
    if (!('caches' in window)) return;
    if (!confirm('Bersihkan cache offline aplikasi & katalog NUSP? Data gudang di Cloud dan browser (localStorage) TIDAK akan terhapus.')) {
      return;
    }
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      saveMeta({ catalogCachedAt: '', catalogBytes: 0 });
      await inspectCacheStatus();
      DB.toast('Cache offline dibersihkan. Silakan refresh halaman untuk memuat ulang file terbaru.', 'info');
    } catch (err) {
      DB.toast(`Gagal membersihkan cache: ${err?.message || 'error'}`, 'error');
    }
  }

  function applySwUpdate() {
    if (swRegistration && swRegistration.waiting) {
      swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
    } else {
      window.location.reload();
    }
  }

  async function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    // Service Worker hanya bekerja di HTTPS atau localhost
    const isSecure = window.location.protocol === 'https:' || window.location.hostname === 'localhost';
    if (!isSecure) return;

    try {
      swRegistration = await navigator.serviceWorker.register('./sw.js', { scope: './' });

      swRegistration.addEventListener('updatefound', () => {
        const newWorker = swRegistration.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            swUpdateAvailable = true;
            renderSettingsCard();
            DB.toast('Pembaruan aplikasi siap diterapkan. Refresh atau klik Terapkan Update di Pengaturan.', 'info');
          }
        });
      });

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        inspectCacheStatus();
      });

      inspectCacheStatus();
    } catch {
      // Tidak menghambat jalannya aplikasi bila sw.js belum di-upload
    }
  }

  // ==================== INSTAL PWA & UNDUH IKON PNG ====================

  async function triggerInstallPwa() {
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          DB.toast('SI-OPNAME sedang dipasang ke layar utama perangkat Anda.');
        }
        deferredInstallPrompt = null;
        renderSettingsCard();
      } catch {
        // Fallback ke panduan manual
      }
      return;
    }

    alert(
      'Cara memasang SI-OPNAME ke layar utama:\n\n' +
        '• Chrome di HP Android / Samsung:\n' +
        '  Ketuk ikon titik tiga (⋮) di pojok kanan atas → pilih "Instal aplikasi" atau "Tambahkan ke layar utama".\n\n' +
        '• Chrome / Edge di Laptop:\n' +
        '  Klik ikon layar kecil bertanda panah di sisi kanan kolom alamat web → pilih "Instal".\n\n' +
        'Tips: Jika Chrome Android hanya menampilkan pintasan biasa, unduh ikon PNG (192×192 & 512×512) dari kartu ini lalu unggah ke GitHub.'
    );
  }

  function downloadGeneratedPngIcon(size) {
    const s = Number(size) === 192 ? 192 : 512;
    const canvas = document.createElement('canvas');
    canvas.width = s;
    canvas.height = s;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const k = s / 512;
    const r = 108 * k;

    // Latar dark slate rounded
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(s - r, 0);
    ctx.quadraticCurveTo(s, 0, s, r);
    ctx.lineTo(s, s - r);
    ctx.quadraticCurveTo(s, s, s - r, s);
    ctx.lineTo(r, s);
    ctx.quadraticCurveTo(0, s, 0, s - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.fill();

    // Bingkai tipis dalam
    const p = 28 * k;
    const ir = 84 * k;
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = Math.max(2, 6 * k);
    ctx.beginPath();
    ctx.moveTo(p + ir, p);
    ctx.lineTo(s - p - ir, p);
    ctx.quadraticCurveTo(s - p, p, s - p, p + ir);
    ctx.lineTo(s - p, s - p - ir);
    ctx.quadraticCurveTo(s - p, s - p, s - p - ir, s - p);
    ctx.lineTo(p + ir, s - p);
    ctx.quadraticCurveTo(p, s - p, p, s - p - ir);
    ctx.lineTo(p, p + ir);
    ctx.quadraticCurveTo(p, p, p + ir, p);
    ctx.closePath();
    ctx.stroke();

    // Kubus isometrik hijau emerald
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo(256 * k, 88 * k);
    ctx.lineTo(402 * k, 168 * k);
    ctx.lineTo(256 * k, 248 * k);
    ctx.lineTo(110 * k, 168 * k);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#059669';
    ctx.beginPath();
    ctx.moveTo(110 * k, 168 * k);
    ctx.lineTo(256 * k, 248 * k);
    ctx.lineTo(256 * k, 412 * k);
    ctx.lineTo(110 * k, 332 * k);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.moveTo(402 * k, 168 * k);
    ctx.lineTo(256 * k, 248 * k);
    ctx.lineTo(256 * k, 412 * k);
    ctx.lineTo(402 * k, 332 * k);
    ctx.closePath();
    ctx.fill();

    // Garis lakban kardus
    ctx.strokeStyle = '#ecfdf5';
    ctx.lineWidth = Math.max(4, 14 * k);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(183 * k, 128 * k);
    ctx.lineTo(329 * k, 208 * k);
    ctx.stroke();

    // Lencana centang
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(358 * k, 356 * k, 78 * k, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(358 * k, 356 * k, 64 * k, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(5, 18 * k);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(326 * k, 356 * k);
    ctx.lineTo(349 * k, 379 * k);
    ctx.lineTo(392 * k, 333 * k);
    ctx.stroke();

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `icon-${s}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      DB.toast(`Ikon icon-${s}.png berhasil diunduh.`);
    }, 'image/png');
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Banner Pengingat Backup di Dashboard
    const pageDash = document.getElementById('page-dashboard');
    if (pageDash && !document.getElementById('banner-backup-reminder')) {
      const el = document.createElement('div');
      el.id = 'banner-backup-reminder';
      el.className = 'hidden mb-4';
      const tahunBanner = document.getElementById('banner-tahun-buku');
      if (tahunBanner) pageDash.insertBefore(el, tahunBanner);
      else pageDash.insertBefore(el, pageDash.firstChild);
    }

    // 2. Kartu Mode PWA, Cache Katalog & Pengingat Backup di Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('card-pwa-backup')) {
      const card = document.createElement('div');
      card.id = 'card-pwa-backup';
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4';
      const anchor =
        document.getElementById('card-harga-folio') ||
        document.getElementById('card-kontrol-audit-nusp') ||
        document.getElementById('card-tutup-buku') ||
        document.getElementById('cloud-settings-card');
      if (anchor) anchor.insertAdjacentElement('afterend', card);
      else pagePengaturan.appendChild(card);
    }
  }

  function renderDashboardBanner() {
    const el = document.getElementById('banner-backup-reminder');
    if (!el) return;

    if (bannerDismissedSession) {
      el.className = 'hidden';
      el.innerHTML = '';
      return;
    }

    const res = evaluateBackupReminder();
    if (!res.shouldRemind) {
      el.className = 'hidden';
      el.innerHTML = '';
      return;
    }

    const isHigh = res.severity === 'HIGH';
    el.className = `mb-4 p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-sm ${
      isHigh
        ? 'bg-amber-50 border-amber-300 text-amber-950'
        : 'bg-sky-50 border-sky-200 text-sky-950'
    }`;

    el.innerHTML = `
      <div class="flex items-start gap-2.5">
        <i data-lucide="hard-drive-download" class="w-4 h-4 shrink-0 mt-0.5 ${isHigh ? 'text-amber-700' : 'text-sky-700'}"></i>
        <div>
          <p class="font-bold">Pengingat Cadangan Data (.json)${res.isPeriodEnd ? ' — Menjelang Tutup Periode' : ''}</p>
          <p class="text-[11px] opacity-90 mt-0.5">${DB.esc(res.reason)}</p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        <button type="button" onclick="PwaBackup.downloadFullBackup()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${isHigh ? 'bg-amber-600 hover:bg-amber-700' : 'bg-sky-600 hover:bg-sky-700'} text-white font-semibold">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh Backup
        </button>
        <button type="button" onclick="PwaBackup.snoozeReminder()" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-medium">
          Tunda 3 Hari
        </button>
        <button type="button" onclick="PwaBackup.dismissBannerSession()" title="Sembunyikan sementara" class="p-1.5 rounded-lg text-slate-500 hover:bg-white/70">
          <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }

  function renderSettingsCard() {
    if (isRendering) return;
    isRendering = true;
    try {
      injectUI();
      const card = document.getElementById('card-pwa-backup');
      if (!card) return;

      const meta = loadMeta();
      const ls = estimateLocalStorageUsage();
      const standalone = isStandaloneMode();
      const meterColor = ls.pct > 80 ? 'bg-red-500' : ls.pct > 55 ? 'bg-amber-500' : 'bg-emerald-500';

      const swBadge = cacheStatus.swActive
        ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">Mode Offline Siap</span>'
        : '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">Standar Browser</span>';

      const installBtnHtml = standalone
        ? '<span class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Terpasang di Perangkat</span>'
        : `<button type="button" onclick="PwaBackup.triggerInstallPwa()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
             <i data-lucide="smartphone" class="w-3.5 h-3.5"></i> ${deferredInstallPrompt ? 'Instal SI-OPNAME' : 'Cara Instal ke Layar Utama'}
           </button>`;

      const updateHtml = swUpdateAvailable
        ? `<div class="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-900">
             <span>Pembaruan file aplikasi tersedia dari GitHub.</span>
             <button type="button" onclick="PwaBackup.applySwUpdate()" class="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">Terapkan Update</button>
           </div>`
        : '';

      card.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-semibold text-slate-900 flex items-center gap-2">
              <i data-lucide="smartphone" class="w-4 h-4 text-emerald-600"></i>
              Mode PWA, Cache Katalog & Pengingat Backup
            </h3>
            <p class="text-xs text-slate-500 mt-0.5">Pasang SI-OPNAME layar penuh di HP/laptop, simpan katalog NUSP di cache lokal, dan atur jadwal backup berkala.</p>
          </div>
          ${swBadge}
        </div>

        ${updateHtml}

        <!-- Baris 1: Instal PWA & Cache Offline -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <p class="font-bold text-slate-800">Aplikasi Layar Penuh (PWA)</p>
            <p class="text-[11px] text-slate-600">Membuka SI-OPNAME tanpa bilah alamat browser agar scan barcode di gudang lebih lega.</p>
            <div class="flex flex-wrap gap-1.5 pt-0.5">
              ${installBtnHtml}
              <button type="button" onclick="PwaBackup.downloadGeneratedPngIcon(192)" title="Unduh icon-192.png jika dibutuhkan manifest Android" class="px-2.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-medium text-[11px]">
                Ikon 192px
              </button>
              <button type="button" onclick="PwaBackup.downloadGeneratedPngIcon(512)" title="Unduh icon-512.png jika dibutuhkan manifest Android" class="px-2.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-medium text-[11px]">
                Ikon 512px
              </button>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <p class="font-bold text-slate-800">Cache Katalog NUSP & File Aplikasi</p>
            <p class="text-[11px] text-slate-600">
              Katalog NUSP: <strong>${cacheStatus.catalogCached ? `Tersimpan Offline (${formatBytes(cacheStatus.catalogBytes)})` : 'Belum di-cache'}</strong><br />
              File aplikasi di cache: <strong>${cacheStatus.shellCount}</strong> file • Data lokal: <strong>${ls.mb.toFixed(2)} MB</strong> / ~5 MB.
            </p>
            <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div class="h-full ${meterColor}" style="width:${Math.max(2, ls.pct).toFixed(1)}%"></div>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-0.5">
              <button type="button" onclick="PwaBackup.warmCatalogCache(true)" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> ${cacheStatus.catalogCached ? 'Perbarui Cache Katalog' : 'Cache Katalog NUSP'}
              </button>
              <button type="button" onclick="PwaBackup.clearAllAppCache()" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-slate-700 font-medium">
                Bersihkan Cache
              </button>
            </div>
          </div>
        </div>

        <!-- Baris 2: Pengingat Backup Rutin -->
        <div class="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 space-y-2.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p class="font-bold text-slate-900">Pengingat Backup Cadangan (.json)</p>
              <p class="text-[11px] text-slate-600">
                Backup terakhir di perangkat ini: <strong>${DB.esc(formatWaktuId(meta.lastBackupAt))}</strong>
                ${meta.lastBackupFile ? `<span class="text-slate-400">(${DB.esc(meta.lastBackupFile)})</span>` : ''}
              </p>
            </div>
            <button type="button" onclick="PwaBackup.downloadFullBackup()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold shrink-0">
              <i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh Backup Sekarang
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1">
            <label class="inline-flex items-center gap-2 cursor-pointer text-slate-700">
              <input type="checkbox" ${meta.enabled ? 'checked' : ''} onchange="PwaBackup.updateReminderOption('enabled', this.checked)" class="rounded text-amber-600" />
              <span>Aktifkan pengingat di Dashboard</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer text-slate-700">
              <input type="checkbox" ${meta.warnPeriodEnd ? 'checked' : ''} onchange="PwaBackup.updateReminderOption('warnPeriodEnd', this.checked)" class="rounded text-amber-600" />
              <span>Ingatkan menjelang akhir triwulan/tahun</span>
            </label>
            <div class="flex items-center gap-2">
              <span class="text-slate-600 font-medium shrink-0">Jadwal:</span>
              <select onchange="PwaBackup.updateReminderOption('intervalDays', Number(this.value))" class="flex-1 px-2.5 py-1 border border-slate-300 rounded-lg bg-white font-medium">
                <option value="7" ${Number(meta.intervalDays) === 7 ? 'selected' : ''}>Setiap 7 hari (Mingguan)</option>
                <option value="14" ${Number(meta.intervalDays) === 14 ? 'selected' : ''}>Setiap 14 hari (2 Minggu)</option>
                <option value="30" ${Number(meta.intervalDays) === 30 ? 'selected' : ''}>Setiap 30 hari (Bulanan)</option>
                <option value="90" ${Number(meta.intervalDays) === 90 ? 'selected' : ''}>Setiap 90 hari (Triwulan)</option>
              </select>
            </div>
          </div>

          <p class="text-[10px] text-slate-500">
            Catatan: File cadangan <code>.json</code> berisi seluruh Master Barang, Mutasi, Kartu Stok 28.b, Riwayat SBBK, Pembelian, Audit Logs, serta Arsip Tutup Buku. PIN Supervisor tetap tersimpan terpisah lokal per perangkat demi keamanan.
          </p>
        </div>
      `;

      if (window.lucide) lucide.createIcons();
    } finally {
      isRendering = false;
    }
  }

  // ==================== HOOK BACKUP & INISIALISASI ====================

  function hookExternalBackups() {
    // 1. Deteksi tombol backup milik TutupBuku
    if (
      window.TutupBuku &&
      typeof window.TutupBuku.downloadFullBackupNow === 'function' &&
      !window.TutupBuku.downloadFullBackupNow._pbWrapped
    ) {
      const orig = window.TutupBuku.downloadFullBackupNow.bind(window.TutupBuku);
      const wrapped = function (...args) {
        const res = orig(...args);
        recordBackupDone('BACKUP-TUTUP-BUKU.json');
        return res;
      };
      wrapped._pbWrapped = true;
      window.TutupBuku.downloadFullBackupNow = wrapped;
    }

    // 2. Deteksi klik tombol unduh backup JSON bawaan di halaman Pengaturan
    document.addEventListener(
      'click',
      (ev) => {
        const btn = ev.target?.closest?.('#page-pengaturan button');
        if (!btn || btn.closest('#card-pwa-backup')) return;
        const txt = String(btn.textContent || '');
        if (/unduh.*backup|download.*backup|export.*json|ekspor.*json|cadangan.*json/i.test(txt)) {
          setTimeout(() => recordBackupDone('backup-manual.json'), 400);
        }
      },
      true
    );
  }

  function boot() {
    injectUI();
    renderDashboardBanner();
    renderSettingsCard();
    hookExternalBackups();
    registerServiceWorker();

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      renderSettingsCard();
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      renderSettingsCard();
      DB.toast('SI-OPNAME berhasil dipasang ke layar utama.');
    });

    // Panaskan cache katalog NUSP pelan-pelan setelah aplikasi selesai dimuat (ringan di laptop lama)
    setTimeout(() => {
      warmCatalogCache(false);
    }, 2500);

    if (window.DB && typeof DB.refreshAll === 'function' && !DB.refreshAll._pbPatched) {
      const origRefresh = DB.refreshAll.bind(DB);
      const wrapped = function () {
        const res = origRefresh();
        try {
          injectUI();
          renderDashboardBanner();
          renderSettingsCard();
        } catch {
          // Jangan ganggu refresh utama
        }
        return res;
      };
      wrapped._pbPatched = true;
      DB.refreshAll = wrapped;
    }
  }

  window.PwaBackup = {
    downloadFullBackup,
    snoozeReminder,
    dismissBannerSession,
    updateReminderOption,
    warmCatalogCache,
    clearAllAppCache,
    applySwUpdate,
    triggerInstallPwa,
    downloadGeneratedPngIcon
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
