(function () {
  const PIN_STORAGE_KEY = 'si_opname_supervisor_pin_v1';
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 30 * 1000;

  let origToggleRole = null;
  let bypassPinOnce = false;
  let bypassClickOnce = false;

  let pendingAction = null; // { onSuccess: fn }
  let setupMode = 'CREATE'; // 'CREATE' | 'CHANGE'
  let failedAttempts = 0;
  let lockedUntil = 0;
  let cooldownTimer = null;
  let idleTimer = null;
  let lastActivityAt = 0;
  let showVerifyText = false;

  const DEFAULT_CFG = {
    enabled: false,
    salt: '',
    pinHash: '',
    pinLen: 6,
    recoverySalt: '',
    recoveryHash: '',
    recoveryHint: '',
    lockOnReload: true,
    autoLockMinutes: 15,
    requirePinOnApprove: true,
    requirePinOnClear: true,
    updatedAt: '',
    failedAttempts: 0,
    lockedUntil: 0
  };

  function loadConfig() {
    try {
      const raw = localStorage.getItem(PIN_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_CFG };
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_CFG, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
    } catch {
      return { ...DEFAULT_CFG };
    }
  }

  function saveConfig(next) {
    try {
      localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(next));
    } catch {
      DB.toast('Gagal menyimpan pengaturan PIN di browser ini.', 'error');
    }
  }

  function randomSalt(len = 16) {
    const chars = 'abcdef0123456789';
    let out = '';
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint8Array(len);
      window.crypto.getRandomValues(buf);
      for (let i = 0; i < buf.length; i++) {
        out += chars[buf[i] % chars.length];
      }
      return out;
    }
    for (let i = 0; i < len; i++) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  async function hashSecret(secret, salt) {
    const text = `${salt}:${String(secret)}`;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(text);
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    // Fallback deterministik bila halaman dibuka tanpa HTTPS
    let h1 = 0xdeadbeef ^ text.length;
    let h2 = 0x41c6ce57 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  function getCurrentRole() {
    try {
      return DB.getData()?.profile?.activeRole === 'SUPERVISOR' ? 'SUPERVISOR' : 'OPERATOR';
    } catch {
      return 'OPERATOR';
    }
  }

  function performToggleRole() {
    bypassPinOnce = true;
    try {
      if (typeof origToggleRole === 'function') {
        origToggleRole();
      } else {
        const data = DB.getData();
        data.profile.activeRole =
          data.profile.activeRole === 'SUPERVISOR' ? 'OPERATOR' : 'SUPERVISOR';
        DB.saveData();
        DB.refreshAll();
      }
    } finally {
      bypassPinOnce = false;
    }
    updateStatusUI();
  }

  function switchRoleTo(targetRole) {
    const current = getCurrentRole();
    if (current === targetRole) return;
    performToggleRole();
  }

  // ==================== AUTO-LOCK SAAT IDLE ====================

  function stopIdleTimer() {
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
  }

  function resetIdleTimer() {
    stopIdleTimer();
    const cfg = loadConfig();
    if (!cfg.enabled || !cfg.autoLockMinutes || cfg.autoLockMinutes <= 0) return;
    if (getCurrentRole() !== 'SUPERVISOR') return;

    const ms = Math.max(1, Number(cfg.autoLockMinutes)) * 60 * 1000;
    idleTimer = setTimeout(() => {
      const latest = loadConfig();
      if (latest.enabled && getCurrentRole() === 'SUPERVISOR') {
        switchRoleTo('OPERATOR');
        DB.toast('Peran dikembalikan ke Operator otomatis (tidak ada aktivitas).', 'info');
      }
    }, ms);
  }

  function onUserActivity() {
    const now = Date.now();
    if (now - lastActivityAt < 1500) return;
    lastActivityAt = now;
    if (getCurrentRole() === 'SUPERVISOR') {
      resetIdleTimer();
    }
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Indikator status PIN kecil di Sidebar Desktop (dekat tombol Ganti Peran)
    const roleBtnDesktop = document.getElementById('btn-toggle-role-desktop');
    if (roleBtnDesktop && !document.getElementById('pin-status-desktop')) {
      const row = document.createElement('div');
      row.id = 'pin-status-desktop';
      row.className = 'mt-2 flex items-center justify-between gap-2 text-[11px]';
      roleBtnDesktop.parentElement?.appendChild(row);
    }

    // 2. Kartu Pengaturan PIN Supervisor di halaman Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('card-pin-supervisor')) {
      const card = document.createElement('div');
      card.id = 'card-pin-supervisor';
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4';
      const anchor =
        document.getElementById('card-impor-excel-shortcut') ||
        document.getElementById('cloud-settings-card');
      if (anchor) anchor.insertAdjacentElement('afterend', card);
      else pagePengaturan.appendChild(card);
    }

    // 3. Modal Verifikasi PIN (Keypad + Keyboard)
    if (!document.getElementById('modal-pin-auth')) {
      const modal = document.createElement('div');
      modal.id = 'modal-pin-auth';
      modal.className =
        'no-print hidden fixed inset-0 z-[65] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3';
      modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-xs w-full p-5 shadow-2xl space-y-3.5">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
                <i data-lucide="lock" class="w-5 h-5"></i>
              </div>
              <div>
                <h3 id="pin-auth-title" class="text-sm font-bold text-slate-900">Masukkan PIN Supervisor</h3>
                <p id="pin-auth-subtitle" class="text-[11px] text-slate-500">Diperlukan untuk membuka akses terkunci.</p>
              </div>
            </div>
            <button type="button" onclick="PinSupervisor.closeVerifyModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>

          <div id="pin-auth-error" class="hidden p-2 rounded-lg bg-red-50 border border-red-200 text-[11px] text-red-700 text-center font-medium"></div>

          <form onsubmit="PinSupervisor.submitVerify(event)" class="space-y-3">
            <div class="relative">
              <input
                id="pin-verify-input"
                type="password"
                inputmode="numeric"
                pattern="[0-9]*"
                maxlength="8"
                autocomplete="off"
                placeholder="••••••"
                class="w-full px-10 py-2.5 border-2 border-slate-300 focus:border-slate-900 rounded-xl text-center text-xl font-bold tracking-[0.35em] focus:outline-none"
              />
              <button
                type="button"
                onclick="PinSupervisor.toggleVerifyMask()"
                title="Tampilkan / Sembunyikan PIN"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
              >
                <i id="pin-verify-eye" data-lucide="eye" class="w-4 h-4"></i>
              </button>
            </div>

            <div class="grid grid-cols-3 gap-1.5 select-none">
              ${['1', '2', '3', '4', '5', '6', '7', '8', '9']
                .map(
                  (d) =>
                    `<button type="button" onclick="PinSupervisor.padPress('${d}')" class="py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-900 font-bold text-base transition">${d}</button>`
                )
                .join('')}
              <button type="button" onclick="PinSupervisor.padClear()" class="py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-600 transition">Hapus</button>
              <button type="button" onclick="PinSupervisor.padPress('0')" class="py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-900 font-bold text-base transition">0</button>
              <button type="button" onclick="PinSupervisor.padBackspace()" class="py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition" title="Mundur 1 digit">
                <i data-lucide="delete" class="w-4 h-4"></i>
              </button>
            </div>

            <button id="btn-pin-verify-submit" type="submit" class="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5">
              <i data-lucide="check" class="w-4 h-4"></i> Konfirmasi PIN
            </button>
          </form>

          <div class="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100">
            <button type="button" onclick="PinSupervisor.openRecoveryModal()" class="text-slate-500 hover:text-slate-800 underline">
              Lupa PIN?
            </button>
            <button type="button" onclick="PinSupervisor.closeVerifyModal()" class="text-slate-400 hover:text-slate-600">
              Batal
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 4. Modal Buat / Ganti PIN Supervisor
    if (!document.getElementById('modal-pin-setup')) {
      const modal = document.createElement('div');
      modal.id = 'modal-pin-setup';
      modal.className =
        'no-print hidden fixed inset-0 z-[65] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3';
      modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 id="pin-setup-title" class="text-base font-bold text-slate-900">Buat PIN Supervisor</h3>
              <p class="text-xs text-slate-500 mt-0.5">PIN berisi 4 sampai 8 digit angka. Disimpan terenkripsi lokal di perangkat ini.</p>
            </div>
            <button type="button" onclick="PinSupervisor.closeSetupModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div id="pin-setup-error" class="hidden p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"></div>

          <form onsubmit="PinSupervisor.submitSetup(event)" class="space-y-3 text-xs">
            <div>
              <label class="block font-medium text-slate-700 mb-1">PIN Baru (4–8 digit angka)</label>
              <input id="pin-setup-new" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" required placeholder="Mis. 123456" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold tracking-[0.25em] text-center" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Ulangi PIN Baru</label>
              <input id="pin-setup-confirm" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" required placeholder="Ulangi angka yang sama" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold tracking-[0.25em] text-center" />
            </div>

            <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
              <p class="font-semibold text-slate-700">Pemulihan Jika Lupa PIN (Opsional)</p>
              <div>
                <label class="block text-[11px] text-slate-500 mb-0.5">Pertanyaan / Petunjuk</label>
                <input id="pin-setup-hint" type="text" placeholder="Mis. Nama ruang kerja / kode map" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md bg-white" />
              </div>
              <div>
                <label class="block text-[11px] text-slate-500 mb-0.5">Kata Pemulihan (minimal 4 huruf/angka)</label>
                <input id="pin-setup-recovery" type="text" placeholder="Kosongkan jika tidak perlu" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md bg-white" />
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button type="button" onclick="PinSupervisor.closeSetupModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-medium">
                Batal
              </button>
              <button type="submit" class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold">
                Simpan PIN
              </button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 5. Modal Pemulihan Lupa PIN
    if (!document.getElementById('modal-pin-recovery')) {
      const modal = document.createElement('div');
      modal.id = 'modal-pin-recovery';
      modal.className =
        'no-print hidden fixed inset-0 z-[65] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-3';
      modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-slate-900">Pemulihan PIN Supervisor</h3>
              <p class="text-xs text-slate-500 mt-0.5">Atur ulang PIN yang terlupa pada perangkat ini.</p>
            </div>
            <button type="button" onclick="PinSupervisor.closeRecoveryModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          <div id="pin-recovery-body" class="space-y-3 text-xs"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function renderSettingsCard() {
    const card = document.getElementById('card-pin-supervisor');
    if (!card) return;

    const cfg = loadConfig();
    const role = getCurrentRole();

    const badge = cfg.enabled
      ? '<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">PIN Aktif</span>'
      : '<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">PIN Belum Aktif</span>';

    const autoOpts = [
      { v: 0, l: 'Nonaktif (manual)' },
      { v: 5, l: 'Setelah 5 menit' },
      { v: 15, l: 'Setelah 15 menit' },
      { v: 30, l: 'Setelah 30 menit' },
      { v: 60, l: 'Setelah 60 menit' }
    ];

    const bodyHtml = cfg.enabled
      ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
          <label class="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer">
            <input type="checkbox" ${cfg.lockOnReload ? 'checked' : ''} onchange="PinSupervisor.updateOption('lockOnReload', this.checked)" class="mt-0.5 rounded text-slate-900" />
            <span><strong>Kunci saat halaman dimuat ulang</strong><br/><span class="text-slate-500">Peran otomatis kembali ke Operator ketika aplikasi dibuka ulang.</span></span>
          </label>
          <label class="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer">
            <input type="checkbox" ${cfg.requirePinOnApprove ? 'checked' : ''} onchange="PinSupervisor.updateOption('requirePinOnApprove', this.checked)" class="mt-0.5 rounded text-slate-900" />
            <span><strong>Minta PIN saat Setujui / Batalkan Sesi</strong><br/><span class="text-slate-500">Konfirmasi ulang PIN sebelum menyetujui atau membatalkan Stock Opname.</span></span>
          </label>
          <label class="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer">
            <input type="checkbox" ${cfg.requirePinOnClear ? 'checked' : ''} onchange="PinSupervisor.updateOption('requirePinOnClear', this.checked)" class="mt-0.5 rounded text-slate-900" />
            <span><strong>Minta PIN saat Kosongkan Semua Data</strong><br/><span class="text-slate-500">Cegah penghapusan massal yang tidak disengaja.</span></span>
          </label>
          <div class="p-2.5 rounded-lg border border-slate-200 flex items-center justify-between gap-2">
            <div>
              <p class="font-semibold text-slate-800">Kunci Otomatis (Idle)</p>
              <p class="text-[11px] text-slate-500">Kembali ke Operator bila diam.</p>
            </div>
            <select onchange="PinSupervisor.updateOption('autoLockMinutes', Number(this.value))" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-medium">
              ${autoOpts
                .map(
                  (o) =>
                    `<option value="${o.v}" ${Number(cfg.autoLockMinutes) === o.v ? 'selected' : ''}>${o.l}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <p class="text-[11px] text-slate-500">
          Pemulihan lupa PIN: <strong>${cfg.recoveryHash ? 'Aktif' : 'Belum diatur'}</strong>
          ${cfg.recoveryHint ? ` (petunjuk: <em>${DB.esc(cfg.recoveryHint)}</em>)` : ''}
          • Peran aktif perangkat ini: <strong>${role}</strong>.
        </p>

        <div class="flex flex-wrap gap-2 pt-1">
          <button type="button" onclick="PinSupervisor.requestChangePin()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="key-round" class="w-3.5 h-3.5"></i> Ubah PIN
          </button>
          ${
            role === 'SUPERVISOR'
              ? `<button type="button" onclick="PinSupervisor.lockNow()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold rounded-lg">
                  <i data-lucide="lock" class="w-3.5 h-3.5"></i> Kunci ke Operator
                 </button>`
              : ''
          }
          <button type="button" onclick="PinSupervisor.requestDisablePin()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-lg">
            <i data-lucide="unlock" class="w-3.5 h-3.5"></i> Nonaktifkan PIN
          </button>
        </div>
      `
      : `
        <p class="text-xs text-slate-600">
          Pasang PIN angka agar pergantian peran ke <strong>Supervisor</strong>, persetujuan sesi Stock Opname, dan tombol <strong>Kosongkan Semua Data</strong> tidak bisa terpencet sembarangan.
          <span class="block text-[11px] text-slate-400 mt-1">Catatan: Pengaturan PIN berlaku lokal per browser/perangkat (pasang di Komputer dan/atau HP sesuai kebutuhan).</span>
        </p>
        <div class="pt-1">
          <button type="button" onclick="PinSupervisor.openSetupModal('CREATE')" class="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="shield-check" class="w-4 h-4"></i> Aktifkan PIN Supervisor
          </button>
        </div>
      `;

    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="font-semibold text-slate-900 flex items-center gap-2">
            <i data-lucide="shield-check" class="w-4 h-4 text-slate-700"></i>
            PIN Pengaman Supervisor
          </h3>
          <p class="text-xs text-slate-500 mt-0.5">Kunci akses peran Supervisor & aksi kritis Stock Opname pada perangkat ini.</p>
        </div>
        ${badge}
      </div>
      ${bodyHtml}
    `;

    if (window.lucide) lucide.createIcons();
  }

  function updateStatusUI() {
    const cfg = loadConfig();
    const role = getCurrentRole();
    const deskRow = document.getElementById('pin-status-desktop');
    if (deskRow) {
      if (cfg.enabled) {
        deskRow.innerHTML = `
          <span class="inline-flex items-center gap-1 text-emerald-400 font-medium">
            <i data-lucide="lock" class="w-3 h-3"></i> PIN Aktif
          </span>
          ${
            role === 'SUPERVISOR'
              ? '<button type="button" onclick="PinSupervisor.lockNow()" class="text-amber-300 hover:text-amber-200 underline">Kunci</button>'
              : '<span class="text-slate-400">Terkunci</span>'
          }
        `;
      } else {
        deskRow.innerHTML = `
          <span class="inline-flex items-center gap-1 text-slate-400">
            <i data-lucide="unlock" class="w-3 h-3"></i> PIN nonaktif
          </span>
          <button type="button" onclick="DB.switchPage('pengaturan')" class="text-sky-300 hover:text-sky-200 underline">Atur</button>
        `;
      }
    }

    renderSettingsCard();
    if (window.lucide) lucide.createIcons();
  }

  // ==================== MODAL VERIFIKASI ====================

  function updateCooldownUI() {
    if (cooldownTimer) {
      clearInterval(cooldownTimer);
      cooldownTimer = null;
    }

    const submitBtn = document.getElementById('btn-pin-verify-submit');
    const errBox = document.getElementById('pin-auth-error');
    const input = document.getElementById('pin-verify-input');

    const tick = () => {
      const remainMs = lockedUntil - Date.now();
      if (remainMs <= 0) {
        if (cooldownTimer) {
          clearInterval(cooldownTimer);
          cooldownTimer = null;
        }
        if (submitBtn) submitBtn.disabled = false;
        if (input) input.disabled = false;
        if (errBox && errBox.dataset.isCooldown === '1') {
          errBox.classList.add('hidden');
          errBox.dataset.isCooldown = '';
        }
        return;
      }
      const sec = Math.ceil(remainMs / 1000);
      if (submitBtn) submitBtn.disabled = true;
      if (input) input.disabled = true;
      if (errBox) {
        errBox.dataset.isCooldown = '1';
        errBox.textContent = `Terlalu banyak salah PIN. Coba lagi dalam ${sec} detik.`;
        errBox.classList.remove('hidden');
      }
    };

    if (lockedUntil > Date.now()) {
      tick();
      cooldownTimer = setInterval(tick, 500);
    } else {
      if (submitBtn) submitBtn.disabled = false;
      if (input) input.disabled = false;
    }
  }

  function openVerifyModal(options = {}) {
    injectUI();
    const cfg = loadConfig();
    failedAttempts = Number(cfg.failedAttempts || 0);
    lockedUntil = Number(cfg.lockedUntil || 0);

    pendingAction = options.onSuccess ? { onSuccess: options.onSuccess } : null;
    showVerifyText = false;

    const titleEl = document.getElementById('pin-auth-title');
    const subEl = document.getElementById('pin-auth-subtitle');
    const errBox = document.getElementById('pin-auth-error');
    const input = document.getElementById('pin-verify-input');
    const eye = document.getElementById('pin-verify-eye');

    if (titleEl) titleEl.textContent = options.title || 'Masukkan PIN Supervisor';
    if (subEl) subEl.textContent = options.subtitle || 'Diperlukan untuk membuka akses terkunci.';
    if (errBox) {
      errBox.classList.add('hidden');
      errBox.dataset.isCooldown = '';
    }
    if (input) {
      input.value = '';
      input.type = 'password';
    }
    if (eye) eye.setAttribute('data-lucide', 'eye');

    document.getElementById('modal-pin-auth')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
    updateCooldownUI();
    setTimeout(() => {
      if (lockedUntil <= Date.now()) input?.focus();
    }, 80);
  }

  function closeVerifyModal() {
    if (cooldownTimer) {
      clearInterval(cooldownTimer);
      cooldownTimer = null;
    }
    pendingAction = null;
    document.getElementById('modal-pin-auth')?.classList.add('hidden');
  }

  function padPress(digit) {
    const input = document.getElementById('pin-verify-input');
    if (!input || input.disabled) return;
    if (input.value.length >= 8) return;
    input.value += digit;
  }

  function padBackspace() {
    const input = document.getElementById('pin-verify-input');
    if (!input || input.disabled) return;
    input.value = input.value.slice(0, -1);
  }

  function padClear() {
    const input = document.getElementById('pin-verify-input');
    if (!input || input.disabled) return;
    input.value = '';
  }

  function toggleVerifyMask() {
    showVerifyText = !showVerifyText;
    const input = document.getElementById('pin-verify-input');
    const eye = document.getElementById('pin-verify-eye');
    if (input) input.type = showVerifyText ? 'text' : 'password';
    if (eye) eye.setAttribute('data-lucide', showVerifyText ? 'eye-off' : 'eye');
    if (window.lucide) lucide.createIcons();
  }

  async function submitVerify(event) {
    event.preventDefault();
    if (lockedUntil > Date.now()) {
      updateCooldownUI();
      return;
    }

    const input = document.getElementById('pin-verify-input');
    const errBox = document.getElementById('pin-auth-error');
    const entered = String(input?.value || '').trim();

    if (!/^\d{4,8}$/.test(entered)) {
      if (errBox) {
        errBox.textContent = 'PIN harus berupa 4–8 digit angka.';
        errBox.classList.remove('hidden');
      }
      return;
    }

    const cfg = loadConfig();
    const enteredHash = await hashSecret(entered, cfg.salt);

    if (enteredHash === cfg.pinHash) {
      cfg.failedAttempts = 0;
      cfg.lockedUntil = 0;
      failedAttempts = 0;
      lockedUntil = 0;
      saveConfig(cfg);

      const action = pendingAction;
      closeVerifyModal();
      if (action && typeof action.onSuccess === 'function') {
        action.onSuccess();
      }
      return;
    }

    failedAttempts += 1;
    cfg.failedAttempts = failedAttempts;
    if (failedAttempts >= MAX_ATTEMPTS) {
      lockedUntil = Date.now() + LOCKOUT_MS;
      cfg.lockedUntil = lockedUntil;
      cfg.failedAttempts = 0;
      failedAttempts = 0;
      saveConfig(cfg);
      if (input) input.value = '';
      updateCooldownUI();
      return;
    }

    saveConfig(cfg);
    if (input) {
      input.value = '';
      input.focus();
    }
    const sisa = MAX_ATTEMPTS - failedAttempts;
    if (errBox) {
      errBox.textContent = `PIN salah. Sisa percobaan: ${sisa} kali.`;
      errBox.classList.remove('hidden');
    }
  }

  // ==================== MODAL BUAT / GANTI / HAPUS PIN ====================

  function openSetupModal(mode = 'CREATE') {
    injectUI();
    setupMode = mode === 'CHANGE' ? 'CHANGE' : 'CREATE';
    const cfg = loadConfig();

    const titleEl = document.getElementById('pin-setup-title');
    const errBox = document.getElementById('pin-setup-error');
    if (titleEl) {
      titleEl.textContent = setupMode === 'CHANGE' ? 'Ubah PIN Supervisor' : 'Buat PIN Supervisor';
    }
    if (errBox) errBox.classList.add('hidden');

    document.getElementById('pin-setup-new').value = '';
    document.getElementById('pin-setup-confirm').value = '';
    document.getElementById('pin-setup-hint').value = setupMode === 'CHANGE' ? cfg.recoveryHint || '' : '';
    document.getElementById('pin-setup-recovery').value = '';

    document.getElementById('modal-pin-setup')?.classList.remove('hidden');
    setTimeout(() => document.getElementById('pin-setup-new')?.focus(), 80);
  }

  function closeSetupModal() {
    document.getElementById('modal-pin-setup')?.classList.add('hidden');
  }

  async function submitSetup(event) {
    event.preventDefault();
    const pinNew = String(document.getElementById('pin-setup-new')?.value || '').trim();
    const pinConfirm = String(document.getElementById('pin-setup-confirm')?.value || '').trim();
    const hint = String(document.getElementById('pin-setup-hint')?.value || '').trim();
    const recovery = String(document.getElementById('pin-setup-recovery')?.value || '').trim();
    const errBox = document.getElementById('pin-setup-error');

    const fail = (msg) => {
      if (errBox) {
        errBox.textContent = msg;
        errBox.classList.remove('hidden');
      }
    };

    if (!/^\d{4,8}$/.test(pinNew)) {
      return fail('PIN harus terdiri dari 4 sampai 8 digit angka saja.');
    }
    if (pinNew !== pinConfirm) {
      return fail('Konfirmasi PIN tidak sama. Periksa kembali angka yang diketik.');
    }
    if (recovery && recovery.length < 4) {
      return fail('Kata pemulihan minimal 4 karakter (atau kosongkan jika tidak dipakai).');
    }

    const prev = loadConfig();
    const salt = randomSalt();
    const pinHash = await hashSecret(pinNew, salt);

    let recoverySalt = setupMode === 'CHANGE' ? prev.recoverySalt : '';
    let recoveryHash = setupMode === 'CHANGE' ? prev.recoveryHash : '';
    let recoveryHint = hint;

    if (recovery) {
      recoverySalt = randomSalt();
      recoveryHash = await hashSecret(recovery.toLowerCase(), recoverySalt);
    } else if (!hint && setupMode === 'CREATE') {
      recoverySalt = '';
      recoveryHash = '';
      recoveryHint = '';
    }

    const next = {
      ...prev,
      enabled: true,
      salt,
      pinHash,
      pinLen: pinNew.length,
      recoverySalt,
      recoveryHash,
      recoveryHint,
      failedAttempts: 0,
      lockedUntil: 0,
      updatedAt: new Date().toISOString()
    };

    saveConfig(next);
    closeSetupModal();
    updateStatusUI();
    resetIdleTimer();
    DB.toast(
      setupMode === 'CHANGE'
        ? 'PIN Supervisor berhasil diperbarui.'
        : 'PIN Supervisor berhasil diaktifkan pada perangkat ini.'
    );
  }

  function requestChangePin() {
    openVerifyModal({
      title: 'Verifikasi PIN Lama',
      subtitle: 'Masukkan PIN saat ini sebelum membuat PIN baru.',
      onSuccess: () => openSetupModal('CHANGE')
    });
  }

  function requestDisablePin() {
    openVerifyModal({
      title: 'Nonaktifkan PIN Supervisor',
      subtitle: 'Masukkan PIN saat ini untuk mematikan kunci pengaman.',
      onSuccess: () => {
        if (!confirm('Nonaktifkan PIN Pengaman Supervisor pada perangkat ini?')) return;
        saveConfig({ ...DEFAULT_CFG });
        stopIdleTimer();
        updateStatusUI();
        DB.toast('PIN Supervisor dinonaktifkan.', 'info');
      }
    });
  }

  function lockNow() {
    if (getCurrentRole() === 'SUPERVISOR') {
      switchRoleTo('OPERATOR');
      stopIdleTimer();
      DB.toast('Akses dikunci kembali ke peran Operator.', 'info');
    }
  }

  function updateOption(key, value) {
    const cfg = loadConfig();
    cfg[key] = value;
    saveConfig(cfg);
    if (key === 'autoLockMinutes') resetIdleTimer();
    updateStatusUI();
    DB.toast('Pengaturan PIN Supervisor disimpan.', 'info');
  }

  // ==================== MODAL PEMULIHAN LUPA PIN ====================

  function openRecoveryModal() {
    const cfg = loadConfig();
    closeVerifyModal();
    injectUI();

    const body = document.getElementById('pin-recovery-body');
    if (!body) return;

    if (!cfg.recoveryHash) {
      body.innerHTML = `
        <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 space-y-1.5">
          <p class="font-semibold">Kata Pemulihan belum diatur.</p>
          <p class="text-[11px]">Data gudang Anda tetap aman di server pusat (Supabase). Untuk mereset PIN lokal di perangkat ini, hapus data situs/browser untuk alamat web ini lalu login kembali dengan akun email & password Anda.</p>
        </div>
        <div class="text-right">
          <button type="button" onclick="PinSupervisor.closeRecoveryModal()" class="px-4 py-2 rounded-lg bg-slate-900 text-white font-semibold">Mengerti</button>
        </div>
      `;
    } else {
      body.innerHTML = `
        ${
          cfg.recoveryHint
            ? `<div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span class="text-[11px] text-slate-500">Petunjuk:</span>
                <p class="font-semibold text-slate-800">${DB.esc(cfg.recoveryHint)}</p>
              </div>`
            : ''
        }
        <div id="pin-recovery-error" class="hidden p-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-[11px]"></div>
        <form onsubmit="PinSupervisor.submitRecovery(event)" class="space-y-3">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Masukkan Kata Pemulihan</label>
            <input id="pin-recovery-input" type="text" required placeholder="Ketik kata pemulihan Anda" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
          </div>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="PinSupervisor.closeRecoveryModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-medium">Batal</button>
            <button type="submit" class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold">Verifikasi</button>
          </div>
        </form>
      `;
    }

    document.getElementById('modal-pin-recovery')?.classList.remove('hidden');
    setTimeout(() => document.getElementById('pin-recovery-input')?.focus(), 80);
  }

  function closeRecoveryModal() {
    document.getElementById('modal-pin-recovery')?.classList.add('hidden');
  }

  async function submitRecovery(event) {
    event.preventDefault();
    const cfg = loadConfig();
    const val = String(document.getElementById('pin-recovery-input')?.value || '')
      .trim()
      .toLowerCase();
    const errBox = document.getElementById('pin-recovery-error');

    const h = await hashSecret(val, cfg.recoverySalt);
    if (h !== cfg.recoveryHash) {
      if (errBox) {
        errBox.textContent = 'Kata pemulihan tidak cocok.';
        errBox.classList.remove('hidden');
      }
      return;
    }

    saveConfig({ ...DEFAULT_CFG });
    closeRecoveryModal();
    updateStatusUI();
    DB.toast('Verifikasi berhasil. Silakan buat PIN Supervisor baru.', 'info');
    openSetupModal('CREATE');
  }

  // ==================== INTERSEPSI AKSI SENSITIF ====================

  function handleGlobalCaptureClick(ev) {
    if (bypassClickOnce) return;
    const target = ev.target;
    if (!target || typeof target.closest !== 'function') return;

    // Jangan ganggu klik di dalam modal/kartu PIN sendiri
    if (
      target.closest(
        '#modal-pin-auth, #modal-pin-setup, #modal-pin-recovery, #card-pin-supervisor'
      )
    ) {
      return;
    }

    const cfg = loadConfig();
    if (!cfg.enabled) return;

    // 1. Tombol Ganti Peran (Desktop & Mobile)
    const roleBtn = target.closest('#btn-toggle-role-desktop, button[onclick*="toggleRole"]');
    if (roleBtn) {
      if (getCurrentRole() === 'SUPERVISOR') {
        // Mengunci kembali ke Operator bebas tanpa PIN
        stopIdleTimer();
        return;
      }
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      openVerifyModal({
        title: 'Masukkan PIN Supervisor',
        subtitle: 'Diperlukan untuk beralih ke peran Supervisor.',
        onSuccess: () => {
          performToggleRole();
          resetIdleTimer();
        }
      });
      return;
    }

    const btn = target.closest('button');
    if (!btn || btn.disabled) return;
    const btnText = String(btn.textContent || '').trim();
    const onclickAttr = String(btn.getAttribute('onclick') || '');

    // 2. Tombol Kosongkan Semua Data (Pengaturan)
    if (
      cfg.requirePinOnClear &&
      btn.closest('#page-pengaturan') &&
      (/kosongkan semua data|hapus semua data/i.test(btnText) ||
        /resetAll|clearAll|kosongkan/i.test(onclickAttr))
    ) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      openVerifyModal({
        title: 'Konfirmasi Hapus Semua Data',
        subtitle: 'Masukkan PIN Supervisor sebelum mengosongkan seluruh data.',
        onSuccess: () => {
          bypassClickOnce = true;
          try {
            btn.click();
          } finally {
            bypassClickOnce = false;
          }
        }
      });
      return;
    }

    // 3. Tombol Setujui / Sahkan / Batalkan Sesi di halaman Stock Opname
    if (cfg.requirePinOnApprove && btn.closest('#page-opname')) {
      const isApprove =
        /\b(setujui|approve|sahkan|finalisasi)\b/i.test(btnText) ||
        /approve|setujui/i.test(onclickAttr);
      const isCancelSession =
        Boolean(btn.closest('#opname-detail-view')) &&
        /batalkan sesi|batal sesi/i.test(btnText);

      if (isApprove || isCancelSession) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        openVerifyModal({
          title: isCancelSession ? 'Konfirmasi Batalkan Sesi' : 'Konfirmasi Persetujuan Opname',
          subtitle: 'Masukkan PIN Supervisor untuk melanjutkan tindakan ini.',
          onSuccess: () => {
            bypassClickOnce = true;
            try {
              btn.click();
            } finally {
              bypassClickOnce = false;
            }
          }
        });
      }
    }
  }

  function patchDBMethods() {
    if (!window.DB) return;

    if (typeof DB.toggleRole === 'function' && !DB.toggleRole._pinWrapped) {
      origToggleRole = DB.toggleRole.bind(DB);
      const wrappedToggle = function () {
        if (bypassPinOnce) return origToggleRole();
        const cfg = loadConfig();
        if (!cfg.enabled || getCurrentRole() === 'SUPERVISOR') {
          const res = origToggleRole();
          if (getCurrentRole() === 'OPERATOR') stopIdleTimer();
          else resetIdleTimer();
          updateStatusUI();
          return res;
        }
        openVerifyModal({
          title: 'Masukkan PIN Supervisor',
          subtitle: 'Diperlukan untuk beralih ke peran Supervisor.',
          onSuccess: () => {
            performToggleRole();
            resetIdleTimer();
          }
        });
      };
      wrappedToggle._pinWrapped = true;
      DB.toggleRole = wrappedToggle;
    }

    if (typeof DB.refreshAll === 'function' && !DB.refreshAll._pinPatched) {
      const origRefresh = DB.refreshAll.bind(DB);
      const wrappedRefresh = function () {
        const res = origRefresh();
        try {
          updateStatusUI();
        } catch {
          // Jangan ganggu refresh utama
        }
        return res;
      };
      wrappedRefresh._pinPatched = true;
      DB.refreshAll = wrappedRefresh;
    }
  }

  function boot() {
    injectUI();
    patchDBMethods();

    const cfg = loadConfig();
    if (cfg.enabled && cfg.lockOnReload && getCurrentRole() === 'SUPERVISOR') {
      switchRoleTo('OPERATOR');
    } else if (cfg.enabled && getCurrentRole() === 'SUPERVISOR') {
      resetIdleTimer();
    }

    updateStatusUI();

    document.addEventListener('click', handleGlobalCaptureClick, true);
    document.addEventListener('click', onUserActivity, { passive: true });
    document.addEventListener('keydown', (e) => {
      onUserActivity();
      if (e.key === 'Escape') {
        if (!document.getElementById('modal-pin-auth')?.classList.contains('hidden')) {
          closeVerifyModal();
        } else if (!document.getElementById('modal-pin-setup')?.classList.contains('hidden')) {
          closeSetupModal();
        } else if (!document.getElementById('modal-pin-recovery')?.classList.contains('hidden')) {
          closeRecoveryModal();
        }
      }
    });
    document.addEventListener('touchstart', onUserActivity, { passive: true });
  }

  window.PinSupervisor = {
    openSetupModal,
    closeSetupModal,
    submitSetup,
    openVerifyModal,
    closeVerifyModal,
    padPress,
    padBackspace,
    padClear,
    toggleVerifyMask,
    submitVerify,
    requestChangePin,
    requestDisablePin,
    lockNow,
    updateOption,
    openRecoveryModal,
    closeRecoveryModal,
    submitRecovery
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
