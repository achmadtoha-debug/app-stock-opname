(function () {
  // Logo Pemerintah Kota Salatiga (ekstrak langsung dari BA STOCK OPNAME 2026.xlsx)
  const LOGO_SALATIGA_B64 =
    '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';

  const DEFAULT_OFFICIAL = {
    pemda: 'PEMERINTAH  KOTA  SALATIGA',
    instansiHeader: 'BADAN KESATUAN BANGSA DAN POLITIK',
    alamat: 'Jl. Letjend. Sukowati No. 51 Salatiga Kode Pos 50724  Telp. (0298) 325159',
    kontak: 'Faks. (0298) 325159 Situs http://bakesbangpol.salatiga.go.id',
    emailKop: 'Surat elektronik bakesbangpol@salatiga.go.id',
    kota: 'SALATIGA',
    pihak1Nama: 'OVI NUR ANITA SARI, A.Md',
    pihak1Nip: '19840617 200801 1 006',
    pembantuNama: 'ACHMAD TOHA ARIYANTO',
    pembantuNip: '-',
    pihak2Nama: 'ANINDITA SULAKSONO WIDAGDO, SE., MM',
    pihak2Nip: '19800228 200312 1 002',
    pihak2JabatanLampiran: 'KEPALA BAKESBANGPOL KOTA SALATIGA'
  };

  const DEFAULT_BIDANG_LIST = [
    'Sekretariat',
    'Bidang Wasbang',
    'Bidang Wasnas',
    'Bidang Poldagri',
    'Bidang Ormas'
  ];

  const BULAN_PANJANG = [
    'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
    'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
  ];

  const PIN_STORAGE_KEY = 'si_opname_supervisor_pin_v1';

  let activeTab = 'KERANJANG'; // 'KERANJANG' | 'RIWAYAT'
  let docJenis = 'KELUAR';     // 'KELUAR' (SBBK) | 'MASUK' (SBM)
  let cart = [];               // [{ barang_id, qty, catatan }]
  let selectedDocId = '';
  let historyFilterJenis = 'ALL'; // 'ALL' | 'KELUAR' | 'MASUK'
  let historyFilterBidang = '';
  let historySearch = '';

  let html5QrCode = null;
  let isCameraActive = false;
  let scanCooldown = false;

  // ==================== UTILITAS UMUM ====================

  function getOfficialConfig() {
    const prof = DB.getData().profile || {};
    return { ...DEFAULT_OFFICIAL, ...(prof.baOfficial || {}) };
  }

  function getBidangList() {
    const prof = DB.getData().profile || {};
    if (Array.isArray(prof.bidangList) && prof.bidangList.length > 0) {
      return prof.bidangList;
    }
    return DEFAULT_BIDANG_LIST;
  }

  function ensureHistoryArray(data) {
    if (!Array.isArray(data.riwayat_sbbk)) {
      data.riwayat_sbbk = [];
    }
    return data.riwayat_sbbk;
  }

  function getActiveBarang() {
    return (DB.getData().barang || [])
      .filter((b) => b.is_active !== false)
      .slice()
      .sort((a, b) => String(a.nama_barang || '').localeCompare(String(b.nama_barang || ''), 'id'));
  }

  function getActorName() {
    const prof = DB.getData()?.profile || {};
    return prof.activeRole === 'SUPERVISOR'
      ? prof.supervisor || 'Supervisor'
      : prof.operator || 'Operator';
  }

  function isPinEnabled() {
    try {
      const raw = localStorage.getItem(PIN_STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.enabled && parsed.pinHash);
    } catch {
      return false;
    }
  }

  function verifyWithPinIfEnabled(title, subtitle, onSuccess) {
    if (isPinEnabled() && window.PinSupervisor && typeof window.PinSupervisor.openVerifyModal === 'function') {
      window.PinSupervisor.openVerifyModal({ title, subtitle, onSuccess });
      return;
    }
    onSuccess();
  }

  function toLocalDateStr(dInput) {
    const d = dInput ? new Date(dInput) : new Date();
    if (isNaN(d.getTime())) return '';
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatTanggalPendek(dateOrIso) {
    if (!dateOrIso) return '-';
    const raw = /^\d{4}-\d{2}-\d{2}$/.test(String(dateOrIso)) ? `${dateOrIso}T00:00:00` : dateOrIso;
    const d = new Date(raw);
    if (isNaN(d.getTime())) return '-';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }

  function formatTanggalUpper(dateOrIso) {
    const raw = /^\d{4}-\d{2}-\d{2}$/.test(String(dateOrIso || ''))
      ? `${dateOrIso}T00:00:00`
      : dateOrIso || new Date().toISOString();
    const d = new Date(raw);
    if (isNaN(d.getTime())) return '';
    return `${String(d.getDate()).padStart(2, '0')} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`;
  }

  function terbilangAngka(n) {
    const num = Math.floor(Math.abs(Number(n || 0)));
    if (num === 0) return 'Nol';
    const satuan = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];

    function convert(x) {
      if (x < 12) return satuan[x];
      if (x < 20) return convert(x - 10) + ' Belas';
      if (x < 100) return convert(Math.floor(x / 10)) + ' Puluh' + (x % 10 ? ' ' + convert(x % 10) : '');
      if (x < 200) return 'Seratus' + (x % 100 ? ' ' + convert(x % 100) : '');
      if (x < 1000) return convert(Math.floor(x / 100)) + ' Ratus' + (x % 100 ? ' ' + convert(x % 100) : '');
      if (x < 2000) return 'Seribu' + (x % 1000 ? ' ' + convert(x % 1000) : '');
      if (x < 1000000) return convert(Math.floor(x / 1000)) + ' Ribu' + (x % 1000 ? ' ' + convert(x % 1000) : '');
      if (x < 1000000000) return convert(Math.floor(x / 1000000)) + ' Juta' + (x % 1000000 ? ' ' + convert(x % 1000000) : '');
      if (x < 1000000000000) return convert(Math.floor(x / 1000000000)) + ' Miliar' + (x % 1000000000 ? ' ' + convert(x % 1000000000) : '');
      return convert(Math.floor(x / 1000000000000)) + ' Triliun' + (x % 1000000000000 ? ' ' + convert(x % 1000000000000) : '');
    }

    return (n < 0 ? 'Minus ' : '') + convert(num).trim();
  }

  function generateNextDocNumber(jenis, dateStr) {
    const d = dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? new Date(`${dateStr}T00:00:00`) : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const prefix = jenis === 'MASUK' ? `SBM/${y}/${m}/` : `SBBK/${y}/${m}/`;

    const hist = ensureHistoryArray(DB.getData());
    let maxSeq = 0;
    for (const h of hist) {
      const no = String(h.nomor || '');
      if (no.startsWith(prefix)) {
        const tail = Number(no.slice(prefix.length).split(/[^0-9]/)[0]);
        if (Number.isFinite(tail) && tail > maxSeq) maxSeq = tail;
      }
    }
    return `${prefix}${String(maxSeq + 1).padStart(3, '0')}`;
  }

  function playBeep(isError = false) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isError ? 'sawtooth' : 'sine';
      osc.frequency.value = isError ? 240 : 1180;
      gain.gain.value = 0.11;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        osc.stop();
        ctx.close();
      }, isError ? 210 : 100);
    } catch {
      // Abaikan jika browser membatasi audio otomatis
    }
  }

  function getSelectedPaperSize() {
    const val = document.getElementById('sbbk-paper-size')?.value || 'FOLIO';
    return val === 'A4' ? 'A4' : 'FOLIO';
  }

  function getShowPricesOption() {
    const el = document.getElementById('sbbk-show-prices');
    return el ? Boolean(el.checked) : true;
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Tombol cepat Keranjang / SBBK di Dashboard
 if (!document.getElementById('btn-dash-sbbk')) {
   const btn = document.createElement('button');
   btn.id = 'btn-dash-sbbk';
   btn.type = 'button';
   btn.onclick = () => window.SbbkKeranjang.openModal('KELUAR', 'KERANJANG');
   btn.className =
     'inline-flex items-center justify-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-lg transition';
   btn.innerHTML = '<i data-lucide="shopping-cart" class="w-4 h-4"></i> Keranjang / SBBK';

   const dashScanBtn = document.getElementById('btn-dash-scan-mutasi');
   const dashOpnameBtn = Array.from(document.querySelectorAll('#page-dashboard button')).find(
     (b) => /mulai stock opname/i.test(b.textContent || '')
   );
   const dashBanner = document.getElementById('banner-tahun-buku');

   if (dashScanBtn) {
     dashScanBtn.insertAdjacentElement('afterend', btn);
   } else if (dashOpnameBtn && dashOpnameBtn.parentElement) {
     const wrap = document.createElement('div');
     wrap.className = 'flex flex-wrap items-center gap-2';
     dashOpnameBtn.parentElement.insertBefore(wrap, dashOpnameBtn);
     wrap.appendChild(btn);
     wrap.appendChild(dashOpnameBtn);
   } else if (dashBanner) {
     const actionGroup = dashBanner.querySelector('div:last-child') || dashBanner;
     actionGroup.insertBefore(btn, actionGroup.firstChild);
   } else {
     const pageDash = document.getElementById('page-dashboard');
     if (pageDash) {
       const topBar = document.createElement('div');
       topBar.className = 'mb-3 flex flex-wrap justify-end gap-2';
       topBar.appendChild(btn);
       pageDash.insertBefore(topBar, pageDash.firstChild);
     }
   }
 }

 // 2. Tombol di halaman Mutasi Stok
 if (!document.getElementById('btn-mutasi-sbbk')) {
   const mutasiBar = document.getElementById('mutasi-barcode-bar');
   const formMutasi = document.getElementById('form-mutasi');
   const actionsWrap = mutasiBar?.querySelector('div.flex.flex-wrap');

   const btn = document.createElement('button');
   btn.id = 'btn-mutasi-sbbk';
   btn.type = 'button';
   btn.onclick = () => window.SbbkKeranjang.openModal('KELUAR', 'KERANJANG');
   btn.className =
     'inline-flex items-center gap-1.5 px-3 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-lg';
   btn.innerHTML = '<i data-lucide="shopping-cart" class="w-4 h-4"></i> Keranjang & SBBK';

   if (actionsWrap) {
     actionsWrap.insertBefore(btn, actionsWrap.firstChild);
   } else if (formMutasi && formMutasi.parentElement) {
     const bar = document.createElement('div');
     bar.className = 'mb-3 flex flex-wrap justify-end gap-2';
     bar.appendChild(btn);
     formMutasi.parentElement.insertBefore(bar, formMutasi);
   }
 }

    // 3. Modal Utama Keranjang Scan & Cetak SBBK
    if (!document.getElementById('modal-sbbk-keranjang')) {
      const modal = document.createElement('div');
      modal.id = 'modal-sbbk-keranjang';
      modal.className =
        'no-print hidden fixed inset-0 z-[63] bg-slate-900/80 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden">
          <!-- Header -->
          <div class="p-3.5 md:p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900 flex items-center gap-2">
                <i data-lucide="shopping-cart" class="w-5 h-5 text-violet-600"></i>
                Keranjang Scan, Bidang & SBBK
              </h3>
              <p class="text-xs text-slate-500">Catat banyak barang sekaligus dalam satu nomor bon, pilih bidang pengambil, lalu cetak Surat Bukti Barang Keluar (SBBK).</p>
            </div>
            <button type="button" onclick="SbbkKeranjang.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Nav Tab & Opsi Kertas -->
          <div class="px-3.5 md:px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div class="flex flex-wrap gap-2">
              <button id="sbbk-tab-KERANJANG" type="button" onclick="SbbkKeranjang.setTab('KERANJANG')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">
                Keranjang Baru (<span id="sbbk-cart-badge">0</span>)
              </button>
              <button id="sbbk-tab-RIWAYAT" type="button" onclick="SbbkKeranjang.setTab('RIWAYAT')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">
                Riwayat SBBK (<span id="sbbk-hist-badge">0</span>)
              </button>
            </div>

            <div class="flex flex-wrap items-center gap-3 text-xs">
              <label class="inline-flex items-center gap-1.5 text-slate-700 cursor-pointer">
                <input id="sbbk-show-prices" type="checkbox" checked class="rounded text-violet-600" />
                <span>Tampilkan harga</span>
              </label>
              <div class="flex items-center gap-1.5">
                <span class="text-slate-600 font-medium">Kertas:</span>
                <select id="sbbk-paper-size" class="px-2 py-1 border border-slate-300 rounded-lg bg-white text-xs font-medium">
                  <option value="FOLIO">F4 / Folio (215 × 330 mm)</option>
                  <option value="A4">A4 (210 × 297 mm)</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Body Keranjang -->
          <div id="sbbk-panel-keranjang" class="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 min-h-[280px]">
            <!-- Jenis Keluar / Masuk -->
            <div class="grid grid-cols-2 gap-2">
              <button id="sbbk-mode-keluar" type="button" onclick="SbbkKeranjang.setJenis('KELUAR')" class="py-2 rounded-lg text-xs font-bold border transition">
                Barang Keluar — SBBK (-)
              </button>
              <button id="sbbk-mode-masuk" type="button" onclick="SbbkKeranjang.setJenis('MASUK')" class="py-2 rounded-lg text-xs font-bold border transition">
                Barang Masuk — SBM (+)
              </button>
            </div>

            <!-- Identitas Bukti & Bidang Pengambil -->
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Nomor Bon / Dokumen</label>
                <div class="flex gap-1">
                  <input id="sbbk-nomor" type="text" placeholder="SBBK/2026/12/001" class="flex-1 min-w-0 px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-mono text-xs" />
                  <button type="button" onclick="SbbkKeranjang.refreshAutoNomor()" title="Buat nomor otomatis berikutnya" class="px-2 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-[11px] font-semibold shrink-0">
                    Auto
                  </button>
                </div>
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Tanggal Bukti</label>
                <input id="sbbk-tanggal" type="date" onchange="SbbkKeranjang.onTanggalChange()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
              <div>
                <label id="sbbk-label-bidang" class="block text-[11px] font-semibold text-slate-600 mb-0.5">Bidang / Unit Pengambil</label>
                <select id="sbbk-bidang" onchange="SbbkKeranjang.onBidangChange()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-medium"></select>
              </div>
              <div id="sbbk-bidang-custom-wrap" class="hidden">
                <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Nama Bidang / Pihak Lain</label>
                <input id="sbbk-bidang-custom" type="text" placeholder="Ketik nama unit / toko / penyedia" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
              <div>
                <label id="sbbk-label-penerima" class="block text-[11px] font-semibold text-slate-600 mb-0.5">Nama Pengambil / Penerima</label>
                <input id="sbbk-penerima" type="text" placeholder="Mis. Budi Santoso" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
              <div>
                <label id="sbbk-label-nip" class="block text-[11px] font-semibold text-slate-600 mb-0.5">NIP Pengambil (opsional)</label>
                <input id="sbbk-penerima-nip" type="text" placeholder="Isi - jika non-ASN" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
              <div class="sm:col-span-2 lg:col-span-3">
                <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Keperluan / Peruntukan / Keterangan</label>
                <input id="sbbk-keperluan" type="text" placeholder="Mis. Kebutuhan administrasi harian / Rakor P4GN / Pengadaan triwulan" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
            </div>

            <!-- Panel Tambah Barang: Scan Kamera, Manual/USB, atau Pilih Daftar -->
            <div class="p-3 rounded-xl border border-violet-200 bg-violet-50/40 space-y-2.5 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="font-bold text-violet-950 flex items-center gap-1.5">
                  <i data-lucide="scan-barcode" class="w-4 h-4 text-violet-600"></i>
                  Tambahkan Barang ke Keranjang
                </p>
                <button id="btn-sbbk-camera-toggle" type="button" onclick="SbbkKeranjang.toggleCamera()" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg">
                  <i data-lucide="camera" class="w-3.5 h-3.5"></i> Nyalakan Kamera HP
                </button>
              </div>

              <div id="sbbk-qr-wrap" class="hidden space-y-1.5">
                <div id="sbbk-qr-reader" class="w-full max-w-md mx-auto rounded-lg overflow-hidden bg-black min-h-[200px]"></div>
                <p class="text-[11px] text-center text-violet-800">Arahkan ke barcode / QR NUSP barang. Setiap 1x bunyi <em>bip</em> otomatis menambah +1 ke keranjang.</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                <form onsubmit="SbbkKeranjang.submitCodeInput(event)" class="flex gap-1.5">
                  <input id="sbbk-code-input" type="text" placeholder="Ketik / scan USB Kode NUSP atau barcode..." class="flex-1 min-w-0 px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white text-xs" />
                  <button type="submit" class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shrink-0">
                    + Tambah
                  </button>
                </form>

                <div class="flex gap-1.5">
                  <select id="sbbk-barang-picker" class="flex-1 min-w-0 px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white text-xs"></select>
                  <button type="button" onclick="SbbkKeranjang.addFromPicker()" class="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg shrink-0">
                    Pilih
                  </button>
                </div>
              </div>

              <div id="sbbk-scan-feedback" class="hidden p-2 rounded-lg border text-xs"></div>
            </div>

            <!-- Tabel Isi Keranjang -->
            <div id="sbbk-cart-container"></div>

            <!-- Banner Dokumen Baru Saja Tersimpan -->
            <div id="sbbk-saved-banner" class="hidden p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2"></div>
          </div>

          <!-- Body Riwayat SBBK -->
          <div id="sbbk-panel-riwayat" class="hidden flex-1 overflow-y-auto p-3 md:p-4 space-y-3 min-h-[280px]"></div>

          <!-- Footer -->
          <div id="sbbk-modal-footer" class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function populateBidangSelect() {
    const sel = document.getElementById('sbbk-bidang');
    if (!sel) return;
    const prevVal = sel.value;
    const list = getBidangList();

    let html = '';
    if (docJenis === 'MASUK') {
      html += '<option value="Pengadaan / Belanja OPD">Pengadaan / Belanja OPD</option>';
      html += '<option value="Hibah / Droping">Hibah / Droping</option>';
      html += '<option value="Pengembalian Bidang">Pengembalian Bidang</option>';
    }
    for (const b of list) {
      html += `<option value="${DB.esc(b)}">${DB.esc(b)}</option>`;
    }
    html += '<option value="__CUSTOM__">Lainnya (ketik manual)...</option>';
    sel.innerHTML = html;

    if (prevVal && Array.from(sel.options).some((o) => o.value === prevVal)) {
      sel.value = prevVal;
    } else if (docJenis === 'KELUAR') {
      sel.value = list[0] || '__CUSTOM__';
    }
    onBidangChange();
  }

  function populateBarangPicker() {
    const sel = document.getElementById('sbbk-barang-picker');
    if (!sel) return;
    const items = getActiveBarang();
    if (items.length === 0) {
      sel.innerHTML = '<option value="">— Belum ada barang aktif —</option>';
      return;
    }
    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};
    sel.innerHTML =
      '<option value="">— Pilih manual dari Master Barang —</option>' +
      items
        .map((b) => {
          const freezeTag = frozenMap[b.id] ? ' [FREEZE]' : '';
          return `<option value="${DB.esc(b.id)}">${DB.esc(b.nama_barang)} (${Number(b.stok_saat_ini || 0)} ${DB.esc(b.satuan || '')})${freezeTag}</option>`;
        })
        .join('');
  }

  function updateBadges() {
    const cartBadge = document.getElementById('sbbk-cart-badge');
    const histBadge = document.getElementById('sbbk-hist-badge');
    const totalQty = cart.reduce((s, it) => s + Number(it.qty || 0), 0);
    if (cartBadge) cartBadge.textContent = `${cart.length}${totalQty > 0 ? ` • ${totalQty}u` : ''}`;
    if (histBadge) histBadge.textContent = String(ensureHistoryArray(DB.getData()).length);
  }

  function updateModeLabels() {
    const btnKeluar = document.getElementById('sbbk-mode-keluar');
    const btnMasuk = document.getElementById('sbbk-mode-masuk');
    const lblBidang = document.getElementById('sbbk-label-bidang');
    const lblPenerima = document.getElementById('sbbk-label-penerima');
    const lblNip = document.getElementById('sbbk-label-nip');

    if (btnKeluar) {
      btnKeluar.className =
        docJenis === 'KELUAR'
          ? 'py-2 rounded-lg text-xs font-bold border bg-red-600 text-white border-red-600 transition'
          : 'py-2 rounded-lg text-xs font-bold border bg-white text-slate-600 border-slate-300 hover:bg-slate-50 transition';
    }
    if (btnMasuk) {
      btnMasuk.className =
        docJenis === 'MASUK'
          ? 'py-2 rounded-lg text-xs font-bold border bg-emerald-600 text-white border-emerald-600 transition'
          : 'py-2 rounded-lg text-xs font-bold border bg-white text-slate-600 border-slate-300 hover:bg-slate-50 transition';
    }

    if (lblBidang) lblBidang.textContent = docJenis === 'MASUK' ? 'Asal / Penyedia / Sumber' : 'Bidang / Unit Pengambil';
    if (lblPenerima) lblPenerima.textContent = docJenis === 'MASUK' ? 'Nama Penyerah / Kurir' : 'Nama Pengambil / Penerima';
    if (lblNip) lblNip.textContent = docJenis === 'MASUK' ? 'NIP / No. Kontak (opsional)' : 'NIP Pengambil (opsional)';
  }

  function showFeedback(type, html) {
    const box = document.getElementById('sbbk-scan-feedback');
    if (!box) return;
    const styles = {
      success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      error: 'bg-red-50 border-red-200 text-red-900',
      warning: 'bg-amber-50 border-amber-200 text-amber-900',
      info: 'bg-blue-50 border-blue-200 text-blue-900'
    };
    box.className = `p-2 rounded-lg border text-xs ${styles[type] || styles.info}`;
    box.innerHTML = html;
    box.classList.remove('hidden');
  }

  // ==================== BUKA / TUTUP & TAB ====================

  function openModal(defaultJenis = 'KELUAR', defaultTab = 'KERANJANG') {
    injectUI();
    docJenis = defaultJenis === 'MASUK' ? 'MASUK' : 'KELUAR';
    activeTab = defaultTab === 'RIWAYAT' ? 'RIWAYAT' : 'KERANJANG';

    const tglEl = document.getElementById('sbbk-tanggal');
    if (tglEl && !tglEl.value) tglEl.value = toLocalDateStr(new Date());

    populateBidangSelect();
    populateBarangPicker();
    updateModeLabels();
    refreshAutoNomor();

    const fb = document.getElementById('sbbk-scan-feedback');
    if (fb) fb.classList.add('hidden');
    const savedBanner = document.getElementById('sbbk-saved-banner');
    if (savedBanner) savedBanner.classList.add('hidden');

    renderCurrentTab();
    document.getElementById('modal-sbbk-keranjang')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  async function closeModal() {
    await stopCamera();
    document.getElementById('modal-sbbk-keranjang')?.classList.add('hidden');
  }

  function setTab(tab) {
    activeTab = tab === 'RIWAYAT' ? 'RIWAYAT' : 'KERANJANG';
    if (activeTab === 'RIWAYAT') stopCamera();
    renderCurrentTab();
  }

  function setJenis(jenis) {
    const next = jenis === 'MASUK' ? 'MASUK' : 'KELUAR';
    if (next === docJenis) return;
    docJenis = next;
    populateBidangSelect();
    updateModeLabels();
    refreshAutoNomor();
    renderCart();
  }

  function onTanggalChange() {
    refreshAutoNomor();
  }

  function refreshAutoNomor() {
    const inp = document.getElementById('sbbk-nomor');
    const tgl = document.getElementById('sbbk-tanggal')?.value || toLocalDateStr(new Date());
    if (inp) inp.value = generateNextDocNumber(docJenis, tgl);
  }

  function onBidangChange() {
    const sel = document.getElementById('sbbk-bidang');
    const wrap = document.getElementById('sbbk-bidang-custom-wrap');
    if (wrap) wrap.classList.toggle('hidden', sel?.value !== '__CUSTOM__');
  }

  function getSelectedBidangText() {
    const sel = document.getElementById('sbbk-bidang');
    if (!sel) return '';
    if (sel.value === '__CUSTOM__') {
      return (document.getElementById('sbbk-bidang-custom')?.value || '').trim() || 'Umum / Lainnya';
    }
    return sel.value;
  }

  function renderCurrentTab() {
    const tCart = document.getElementById('sbbk-tab-KERANJANG');
    const tHist = document.getElementById('sbbk-tab-RIWAYAT');
    const pCart = document.getElementById('sbbk-panel-keranjang');
    const pHist = document.getElementById('sbbk-panel-riwayat');

    const activeCls = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 text-white transition';
    const idleCls = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';

    if (tCart) tCart.className = activeTab === 'KERANJANG' ? activeCls : idleCls;
    if (tHist) tHist.className = activeTab === 'RIWAYAT' ? activeCls : idleCls;
    if (pCart) pCart.classList.toggle('hidden', activeTab !== 'KERANJANG');
    if (pHist) pHist.classList.toggle('hidden', activeTab !== 'RIWAYAT');

    updateBadges();
    if (activeTab === 'KERANJANG') {
      renderCart();
    } else {
      renderHistory();
    }
    if (window.lucide) lucide.createIcons();
  }

  // ==================== KAMERA SCANNER ====================

  async function toggleCamera() {
    if (isCameraActive) {
      await stopCamera();
    } else {
      await startCamera();
    }
  }

  async function startCamera() {
    if (typeof Html5Qrcode === 'undefined') {
      DB.toast('Library kamera scanner belum termuat.', 'error');
      return;
    }

    const wrap = document.getElementById('sbbk-qr-wrap');
    const readerEl = document.getElementById('sbbk-qr-reader');
    const btn = document.getElementById('btn-sbbk-camera-toggle');
    if (!wrap || !readerEl) return;

    readerEl.innerHTML = '';
    wrap.classList.remove('hidden');
    isCameraActive = true;
    scanCooldown = false;

    if (btn) {
      btn.innerHTML = '<i data-lucide="camera-off" class="w-3.5 h-3.5"></i> Matikan Kamera';
      btn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg';
      if (window.lucide) lucide.createIcons();
    }

    try {
      html5QrCode = new Html5Qrcode('sbbk-qr-reader', {
        experimentalFeatures: { useBarCodeDetectorIfSupported: true }
      });
    } catch {
      html5QrCode = new Html5Qrcode('sbbk-qr-reader');
    }

    const config = { fps: 10, qrbox: { width: 240, height: 140 } };
    const onDecoded = (decodedText) => {
      if (!isCameraActive || scanCooldown) return;
      scanCooldown = true;
      addBarangByCode(decodedText);
      setTimeout(() => {
        scanCooldown = false;
      }, 1500);
    };

    try {
      await html5QrCode.start({ facingMode: 'environment' }, config, onDecoded, () => {});
    } catch {
      try {
        await html5QrCode.start({ facingMode: 'user' }, config, onDecoded, () => {});
      } catch {
        readerEl.innerHTML =
          '<div class="p-4 text-center text-white text-xs">Kamera tidak dapat diakses. Izinkan kamera di browser HP, atau ketik kode/pilih barang di bawah.</div>';
      }
    }
  }

  async function stopCamera() {
    isCameraActive = false;
    const wrap = document.getElementById('sbbk-qr-wrap');
    const btn = document.getElementById('btn-sbbk-camera-toggle');
    if (html5QrCode) {
      try {
        if (html5QrCode.isScanning) {
          await html5QrCode.stop();
        }
        html5QrCode.clear();
      } catch {
        // Abaikan error saat menghentikan kamera
      }
      html5QrCode = null;
    }
    if (wrap) wrap.classList.add('hidden');
    if (btn) {
      btn.innerHTML = '<i data-lucide="camera" class="w-3.5 h-3.5"></i> Nyalakan Kamera HP';
      btn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg';
      if (window.lucide) lucide.createIcons();
    }
  }

  // ==================== KELOLA KERANJANG ====================

  function findBarangByCode(rawCode) {
    const code = String(rawCode || '').trim().toLowerCase();
    if (!code) return null;
    return (
      getActiveBarang().find(
        (b) =>
          String(b.kode_sku || '').trim().toLowerCase() === code ||
          String(b.barcode || '').trim().toLowerCase() === code
      ) || null
    );
  }

  function addBarangToCart(brg) {
    if (!brg) return;

    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};
    if (frozenMap[brg.id]) {
      playBeep(true);
      showFeedback(
        'error',
        `<strong>Diblokir (Freeze Stock)!</strong> ${DB.esc(brg.nama_barang)} sedang terkunci pada sesi opname <strong>${DB.esc(frozenMap[brg.id].kode_sesi)}</strong>.`
      );
      return;
    }

    const stokTersedia = Number(brg.stok_saat_ini || 0);
    const existing = cart.find((c) => c.barang_id === brg.id);
    const nextQty = existing ? Number(existing.qty || 0) + 1 : 1;

    if (docJenis === 'KELUAR' && nextQty > stokTersedia) {
      playBeep(true);
      showFeedback(
        'error',
        `<strong>Stok tidak cukup!</strong> ${DB.esc(brg.nama_barang)} hanya tersisa <strong>${stokTersedia} ${DB.esc(brg.satuan || '')}</strong>.`
      );
      return;
    }

    if (existing) {
      existing.qty = nextQty;
    } else {
      cart.push({ barang_id: brg.id, qty: 1, catatan: '' });
    }

    playBeep(false);
    showFeedback(
      'success',
      `Ditambahkan: <strong>${DB.esc(brg.nama_barang)}</strong> — jumlah di keranjang: <strong>${nextQty} ${DB.esc(brg.satuan || '')}</strong>.`
    );
    updateBadges();
    renderCart();
  }

  function addBarangByCode(rawCode) {
    const code = String(rawCode || '').trim();
    if (!code) return;
    const brg = findBarangByCode(code);
    if (!brg) {
      playBeep(true);
      showFeedback('warning', `Kode <strong>"${DB.esc(code)}"</strong> tidak ditemukan di Master Barang aktif.`);
      return;
    }
    addBarangToCart(brg);
  }

  function submitCodeInput(event) {
    event.preventDefault();
    const inp = document.getElementById('sbbk-code-input');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    addBarangByCode(val);
    inp.value = '';
    inp.focus();
  }

  function addFromPicker() {
    const sel = document.getElementById('sbbk-barang-picker');
    const id = sel?.value || '';
    if (!id) {
      DB.toast('Pilih barang dari daftar terlebih dahulu.', 'warning');
      return;
    }
    const brg = getActiveBarang().find((b) => b.id === id);
    if (brg) addBarangToCart(brg);
    sel.value = '';
  }

  function stepQty(idx, delta) {
    const item = cart[idx];
    if (!item) return;
    const brg = (DB.getData().barang || []).find((b) => b.id === item.barang_id);
    if (!brg) return;
    setQty(idx, Number(item.qty || 0) + delta);
  }

  function setQty(idx, rawVal) {
    const item = cart[idx];
    if (!item) return;
    const brg = (DB.getData().barang || []).find((b) => b.id === item.barang_id);
    if (!brg) return;

    let qty = Math.max(1, Math.floor(Number(rawVal) || 1));
    const stokTersedia = Number(brg.stok_saat_ini || 0);
    if (docJenis === 'KELUAR' && qty > stokTersedia) {
      if (stokTersedia <= 0) {
        DB.toast(`Stok ${brg.nama_barang} habis (0).`, 'error');
        return;
      }
      qty = stokTersedia;
      DB.toast(`Maksimal sesuai stok tersedia: ${stokTersedia} ${brg.satuan || ''}.`, 'warning');
    }
    item.qty = qty;
    updateBadges();
    renderCart();
  }

  function setItemCatatan(idx, val) {
    if (!cart[idx]) return;
    cart[idx].catatan = String(val || '');
  }

  function removeCartItem(idx) {
    cart.splice(idx, 1);
    updateBadges();
    renderCart();
  }

  function clearCart() {
    if (cart.length === 0) return;
    if (!confirm('Kosongkan seluruh barang di keranjang ini?')) return;
    cart = [];
    updateBadges();
    renderCart();
  }

  function renderCart() {
    const container = document.getElementById('sbbk-cart-container');
    const footer = document.getElementById('sbbk-modal-footer');
    if (!container || !footer) return;

    const dataBarang = DB.getData().barang || [];
    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};

    let totalQty = 0;
    let totalNilai = 0;
    let hasIssue = false;

    const rowsHtml = cart
      .map((item, idx) => {
        const brg = dataBarang.find((b) => b.id === item.barang_id);
        if (!brg) return '';
        const qty = Number(item.qty || 0);
        const harga = Number(brg.harga_satuan || 0);
        const sub = qty * harga;
        const stok = Number(brg.stok_saat_ini || 0);
        const isFrozen = Boolean(frozenMap[brg.id]);
        const isOver = docJenis === 'KELUAR' && qty > stok;
        if (isFrozen || isOver) hasIssue = true;

        totalQty += qty;
        totalNilai += sub;

        return `
          <tr class="${isFrozen || isOver ? 'bg-red-50' : 'hover:bg-slate-50'}">
            <td class="border border-slate-200 px-2 py-1.5 text-center">${idx + 1}</td>
            <td class="border border-slate-200 px-2 py-1.5">
              <div class="font-semibold text-slate-900">${DB.esc(brg.nama_barang)}</div>
              <div class="text-[10px] text-slate-500">
                <span class="font-mono">${DB.esc(brg.kode_sku || '-')}</span> • Stok: <strong>${stok}</strong> ${DB.esc(brg.satuan || '')}
                ${isFrozen ? '<span class="ml-1 text-red-700 font-bold">[FREEZE]</span>' : ''}
                ${isOver ? '<span class="ml-1 text-red-700 font-bold">[STOK KURANG]</span>' : ''}
              </div>
            </td>
            <td class="border border-slate-200 px-2 py-1.5 text-center whitespace-nowrap">
              <div class="inline-flex items-center gap-1">
                <button type="button" onclick="SbbkKeranjang.stepQty(${idx}, -1)" class="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700">-</button>
                <input type="number" min="1" value="${qty}" onchange="SbbkKeranjang.setQty(${idx}, this.value)" class="w-12 px-1 py-0.5 border border-slate-300 rounded text-center text-xs font-bold bg-white" />
                <button type="button" onclick="SbbkKeranjang.stepQty(${idx}, 1)" class="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700">+</button>
              </div>
            </td>
            <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap">${DB.formatRupiah(sub)}</td>
            <td class="border border-slate-200 px-2 py-1.5 min-w-[140px]">
              <input type="text" value="${DB.esc(item.catatan || '')}" oninput="SbbkKeranjang.setItemCatatan(${idx}, this.value)" placeholder="Ket. item (opsional)" class="w-full px-2 py-1 border border-slate-200 rounded text-[11px] bg-white" />
            </td>
            <td class="border border-slate-200 px-2 py-1.5 text-center">
              <button type="button" onclick="SbbkKeranjang.removeCartItem(${idx})" title="Hapus dari keranjang" class="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </td>
          </tr>
        `;
      })
      .join('');

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="py-10 px-4 text-center rounded-xl border-2 border-dashed border-slate-200 text-slate-400 text-xs space-y-1">
          <p class="font-semibold text-slate-500">Keranjang masih kosong.</p>
          <p>Scan barcode NUSP dengan kamera HP, ketik kode, atau pilih barang dari dropdown di atas.</p>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-xs border-collapse min-w-[660px]">
            <thead class="bg-slate-100 text-slate-700">
              <tr>
                <th class="border border-slate-200 px-2 py-2 w-8">No</th>
                <th class="border border-slate-200 px-2 py-2 text-left">Barang & Kode NUSP</th>
                <th class="border border-slate-200 px-2 py-2 w-28 text-center">Jumlah</th>
                <th class="border border-slate-200 px-2 py-2 w-28 text-right">Subtotal</th>
                <th class="border border-slate-200 px-2 py-2 text-left w-40">Catatan Item</th>
                <th class="border border-slate-200 px-2 py-2 w-10"></th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
              <tr class="bg-slate-100 font-bold">
                <td colspan="2" class="border border-slate-200 px-2.5 py-2">TOTAL (${cart.length} jenis barang)</td>
                <td class="border border-slate-200 px-2 py-2 text-center">${totalQty.toLocaleString('id-ID')} unit</td>
                <td class="border border-slate-200 px-2 py-2 text-right">${DB.formatRupiah(totalNilai)}</td>
                <td colspan="2" class="border border-slate-200 px-2 py-2 text-[10px] font-normal italic text-slate-600">${DB.esc(terbilangAngka(totalNilai))} Rupiah</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    const saveText =
      docJenis === 'MASUK'
        ? `Simpan Penerimaan SBM (${cart.length})`
        : `Simpan Pengeluaran SBBK (${cart.length})`;

    footer.innerHTML = `
      <div class="flex flex-wrap items-center gap-2">
        ${
          cart.length > 0
            ? `<button type="button" onclick="SbbkKeranjang.clearCart()" class="px-3 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold">Kosongkan</button>`
            : `<span class="text-xs text-slate-500">Siap memindai atau memilih barang.</span>`
        }
        ${hasIssue ? '<span class="text-xs text-red-600 font-semibold">Perbaiki baris berwarna merah sebelum menyimpan.</span>' : ''}
      </div>
      <div class="flex flex-wrap justify-end gap-2">
        <button type="button" onclick="SbbkKeranjang.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
          Tutup
        </button>
        <button type="button" ${cart.length === 0 || hasIssue ? 'disabled' : ''} onclick="SbbkKeranjang.saveTransactionBatch()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg ${docJenis === 'MASUK' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-violet-600 hover:bg-violet-700'} disabled:bg-slate-300 text-white text-xs font-semibold">
          <i data-lucide="save" class="w-4 h-4"></i> ${saveText}
        </button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }

  // ==================== SIMPAN BATCH TRANSAKSI & SBBK ====================

  function saveTransactionBatch() {
    if (cart.length === 0) {
      DB.toast('Keranjang masih kosong.', 'warning');
      return;
    }

    const tglStr = (document.getElementById('sbbk-tanggal')?.value || '').trim() || toLocalDateStr(new Date());
    const nomor = (document.getElementById('sbbk-nomor')?.value || '').trim() || generateNextDocNumber(docJenis, tglStr);
    const bidang = getSelectedBidangText() || (docJenis === 'MASUK' ? 'Pengadaan' : 'Sekretariat');
    const penerima = (document.getElementById('sbbk-penerima')?.value || '').trim();
    const penerimaNip = (document.getElementById('sbbk-penerima-nip')?.value || '').trim();
    const keperluan = (document.getElementById('sbbk-keperluan')?.value || '').trim();

    if (docJenis === 'KELUAR' && !penerima) {
      DB.toast('Isi Nama Pengambil / Penerima terlebih dahulu agar tercantum di SBBK.', 'warning');
      document.getElementById('sbbk-penerima')?.focus();
      return;
    }

    const data = DB.getData();
    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};

    // Validasi ulang seluruh baris terhadap kondisi stok terbaru
    for (const c of cart) {
      const brg = data.barang.find((b) => b.id === c.barang_id && b.is_active !== false);
      if (!brg) {
        DB.toast('Salah satu barang sudah dihapus / tidak aktif.', 'error');
        return;
      }
      if (frozenMap[brg.id]) {
        DB.toast(`${brg.nama_barang} sedang terkunci (Freeze Opname).`, 'error');
        return;
      }
      const qty = Math.max(0, Math.floor(Number(c.qty || 0)));
      if (qty < 1) {
        DB.toast(`Jumlah untuk ${brg.nama_barang} harus minimal 1.`, 'warning');
        return;
      }
      if (docJenis === 'KELUAR' && qty > Number(brg.stok_saat_ini || 0)) {
        DB.toast(`Stok ${brg.nama_barang} tidak mencukupi (sisa ${brg.stok_saat_ini}).`, 'error');
        return;
      }
    }

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const txIso = /^\d{4}-\d{2}-\d{2}$/.test(tglStr)
      ? new Date(`${tglStr}T${hh}:${mm}:${ss}`).toISOString()
      : now.toISOString();
    const actor = getActorName();

    const docId = DB.uid('sbbk');
    const docItems = [];
    const trxIds = [];
    let totalQty = 0;
    let totalNilai = 0;

    for (const c of cart) {
      const brg = data.barang.find((b) => b.id === c.barang_id);
      const qty = Math.floor(Number(c.qty));
      const harga = Number(brg.harga_satuan || 0);
      const saldoSebelum = Number(brg.stok_saat_ini || 0);
      const delta = docJenis === 'MASUK' ? qty : -qty;
      const saldoSesudah = saldoSebelum + delta;
      const subtotal = qty * harga;

      brg.stok_saat_ini = saldoSesudah;
      brg.updated_at = now.toISOString();

      const ketParts = [`[${bidang}]`];
      if (penerima) ketParts.push(penerima);
      if (keperluan) ketParts.push(`— ${keperluan}`);
      if (c.catatan) ketParts.push(`(${c.catatan})`);

      const trxId = DB.uid('trx');
      trxIds.push(trxId);
      data.transaksi.unshift({
        id: trxId,
        barang_id: brg.id,
        sesi_opname_id: null,
        jenis_transaksi: docJenis,
        jumlah: delta,
        saldo_sebelum: saldoSebelum,
        saldo_sesudah: saldoSesudah,
        no_dokumen: nomor,
        keterangan: ketParts.join(' '),
        actor_name: actor,
        tanggal_transaksi: txIso
      });

      docItems.push({
        barang_id: brg.id,
        kode_sku: brg.kode_sku || '',
        nama_barang: brg.nama_barang || '',
        satuan: brg.satuan || 'Buah',
        qty,
        harga_satuan: harga,
        subtotal,
        catatan: c.catatan || ''
      });
      totalQty += qty;
      totalNilai += subtotal;
    }

    const docRecord = {
      id: docId,
      nomor,
      jenis: docJenis,
      tanggal: tglStr,
      created_at: now.toISOString(),
      bidang,
      penerima: penerima || '-',
      penerima_nip: penerimaNip || '',
      keperluan: keperluan || '',
      actor_name: actor,
      status: 'AKTIF',
      items: docItems,
      trx_ids: trxIds,
      total_qty: totalQty,
      total_nilai: totalNilai
    };

    ensureHistoryArray(data).unshift(docRecord);

    DB.saveData();
    DB.refreshAll();

    cart = [];
    selectedDocId = docId;
    playBeep(false);
    populateBarangPicker();
    refreshAutoNomor();
    updateBadges();
    renderCart();

    const banner = document.getElementById('sbbk-saved-banner');
    if (banner) {
      banner.innerHTML = `
        <div>
          <p class="font-bold">Tersimpan! ${DB.esc(nomor)} (${DB.esc(bidang)} — ${totalQty} unit • ${DB.formatRupiah(totalNilai)})</p>
          <p class="text-[11px]">Stok sudah diperbarui otomatis dan tercatat di Buku Persediaan (28.b).</p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="SbbkKeranjang.printDoc('${DB.esc(docId)}')" class="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak SBBK / PDF
          </button>
          <button type="button" onclick="SbbkKeranjang.downloadDocExcel('${DB.esc(docId)}')" class="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i> Excel (.xlsx)
          </button>
        </div>
      `;
      banner.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }

    DB.toast(`${docJenis === 'MASUK' ? 'SBM' : 'SBBK'} ${nomor} berhasil disimpan (${docItems.length} jenis barang).`);
  }

  // ==================== TAB RIWAYAT SBBK & REKAP PER BIDANG ====================

  function setHistoryFilter(key, val) {
    if (key === 'jenis') historyFilterJenis = val;
    else if (key === 'bidang') historyFilterBidang = val;
    else if (key === 'search') historySearch = val;
    renderHistory();
  }

  function renderHistory() {
    const panel = document.getElementById('sbbk-panel-riwayat');
    const footer = document.getElementById('sbbk-modal-footer');
    if (!panel || !footer) return;

    const allHist = ensureHistoryArray(DB.getData());
    const bidangSet = new Set(getBidangList());
    for (const h of allHist) {
      if (h.bidang) bidangSet.add(h.bidang);
    }

    // Rekap SBBK Keluar aktif per Bidang
    const rekapBidang = new Map();
    for (const b of getBidangList()) rekapBidang.set(b, { count: 0, nilai: 0 });
    for (const h of allHist) {
      if (h.status === 'DIBATALKAN' || h.jenis !== 'KELUAR') continue;
      const cur = rekapBidang.get(h.bidang) || { count: 0, nilai: 0 };
      cur.count += 1;
      cur.nilai += Number(h.total_nilai || 0);
      rekapBidang.set(h.bidang, cur);
    }

    const q = historySearch.trim().toLowerCase();
    const filtered = allHist.filter((h) => {
      if (historyFilterJenis !== 'ALL' && h.jenis !== historyFilterJenis) return false;
      if (historyFilterBidang && h.bidang !== historyFilterBidang) return false;
      if (q) {
        const hay = [h.nomor, h.bidang, h.penerima, h.keperluan, ...(h.items || []).map((i) => i.nama_barang)]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const cardsBidangHtml = Array.from(rekapBidang.entries())
      .map(
        ([nama, info]) => `
        <button type="button" onclick="SbbkKeranjang.setHistoryFilter('bidang', '${DB.esc(historyFilterBidang === nama ? '' : nama)}')" class="p-2 rounded-lg border text-left transition ${historyFilterBidang === nama ? 'border-violet-500 bg-violet-50' : 'border-slate-200 bg-white hover:bg-slate-50'}">
          <div class="text-[10px] font-semibold text-slate-600 truncate">${DB.esc(nama)}</div>
          <div class="text-xs font-bold text-slate-900">${DB.formatRupiah(info.nilai)}</div>
          <div class="text-[10px] text-slate-400">${info.count} SBBK</div>
        </button>`
      )
      .join('');

    const rowsHtml =
      filtered.length === 0
        ? '<tr><td colspan="6" class="border border-slate-200 px-3 py-8 text-center text-slate-400 italic">Belum ada riwayat dokumen yang sesuai filter.</td></tr>'
        : filtered
            .map((h) => {
              const isCancel = h.status === 'DIBATALKAN';
              const isLatest = h.id === selectedDocId && !isCancel;
              const strikeCls = isCancel ? 'line-through text-slate-400' : '';
              const jenisBadge =
                h.jenis === 'MASUK'
                  ? '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">MASUK</span>'
                  : '<span class="px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-[10px] font-bold">KELUAR</span>';
              const statusBadge = isCancel
                ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px] font-bold">BATAL</span>'
                : '';
              return `
                <tr class="${isCancel ? 'bg-slate-50' : isLatest ? 'bg-violet-50/50' : 'hover:bg-slate-50'}">
                  <td class="border border-slate-200 px-2 py-1.5 whitespace-nowrap ${strikeCls}">
                    <div class="font-mono text-[11px] font-semibold ${isCancel ? 'text-slate-400' : 'text-slate-900'}">${DB.esc(h.nomor)}</div>
                    <div class="text-[10px] text-slate-500">${DB.esc(formatTanggalPendek(h.tanggal))}</div>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 text-center">${jenisBadge}${statusBadge}</td>
                  <td class="border border-slate-200 px-2 py-1.5 ${strikeCls}">
                    <div class="font-semibold">${DB.esc(h.bidang)}</div>
                    <div class="text-[10px] text-slate-500">${DB.esc(h.penerima)}${h.keperluan ? ` • ${DB.esc(h.keperluan)}` : ''}</div>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 text-center whitespace-nowrap ${strikeCls}">${(h.items || []).length} jenis<br/><span class="text-[10px] text-slate-500">${Number(h.total_qty || 0)} unit</span></td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right font-semibold whitespace-nowrap ${strikeCls}">${DB.formatRupiah(h.total_nilai)}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-center whitespace-nowrap">
                    <button type="button" onclick="SbbkKeranjang.printDoc('${DB.esc(h.id)}')" class="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-semibold mr-1">PDF</button>
                    <button type="button" onclick="SbbkKeranjang.downloadDocExcel('${DB.esc(h.id)}')" class="px-2 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-semibold mr-1">Excel</button>
                    ${
                      isCancel
                        ? ''
                        : `<button type="button" onclick="SbbkKeranjang.requestCancelDoc('${DB.esc(h.id)}')" class="px-2 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[10px] font-semibold">Batal</button>`
                    }
                  </td>
                </tr>
              `;
            })
            .join('');

    panel.innerHTML = `
      <div class="space-y-1.5">
        <p class="text-[11px] font-semibold text-slate-600">Rekap Pengeluaran SBBK Aktif per Bidang (klik kartu untuk memfilter):</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">${cardsBidangHtml}</div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <select onchange="SbbkKeranjang.setHistoryFilter('jenis', this.value)" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
          <option value="ALL" ${historyFilterJenis === 'ALL' ? 'selected' : ''}>Semua Jenis (SBBK & SBM)</option>
          <option value="KELUAR" ${historyFilterJenis === 'KELUAR' ? 'selected' : ''}>Barang Keluar (SBBK)</option>
          <option value="MASUK" ${historyFilterJenis === 'MASUK' ? 'selected' : ''}>Barang Masuk (SBM)</option>
        </select>
        <select onchange="SbbkKeranjang.setHistoryFilter('bidang', this.value)" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
          <option value="">Semua Bidang / Sumber</option>
          ${Array.from(bidangSet)
            .map((b) => `<option value="${DB.esc(b)}" ${historyFilterBidang === b ? 'selected' : ''}>${DB.esc(b)}</option>`)
            .join('')}
        </select>
        <input type="text" value="${DB.esc(historySearch)}" oninput="SbbkKeranjang.setHistoryFilter('search', this.value)" placeholder="Cari no. bon / pengambil / barang..." class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
      </div>

      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[720px]">
          <thead class="bg-slate-100 text-slate-700">
            <tr>
              <th class="border border-slate-200 px-2 py-2 text-left w-36">Nomor & Tanggal</th>
              <th class="border border-slate-200 px-2 py-2 w-24">Jenis</th>
              <th class="border border-slate-200 px-2 py-2 text-left">Bidang / Pengambil</th>
              <th class="border border-slate-200 px-2 py-2 w-24">Rincian</th>
              <th class="border border-slate-200 px-2 py-2 w-28 text-right">Total Nilai</th>
              <th class="border border-slate-200 px-2 py-2 w-36 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    footer.innerHTML = `
      <span class="text-xs text-slate-500">Menampilkan ${filtered.length} dari ${allHist.length} dokumen SBBK/SBM.</span>
      <button type="button" onclick="SbbkKeranjang.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
        Tutup
      </button>
    `;
  }

  function requestCancelDoc(docId) {
    const doc = ensureHistoryArray(DB.getData()).find((h) => h.id === docId);
    if (!doc || doc.status === 'DIBATALKAN') return;

    verifyWithPinIfEnabled(
      `Batalkan ${doc.nomor}`,
      'Masukkan PIN Supervisor untuk membatalkan bukti ini dan mengembalikan stok.',
      () => {
        if (!confirm(`Batalkan ${doc.nomor} (${doc.bidang})? Stok seluruh barang di dokumen ini akan dikembalikan otomatis.`)) {
          return;
        }
        executeCancelDoc(docId);
      }
    );
  }

  function executeCancelDoc(docId) {
    const data = DB.getData();
    const doc = ensureHistoryArray(data).find((h) => h.id === docId);
    if (!doc || doc.status === 'DIBATALKAN') return;

    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};
    for (const it of doc.items || []) {
      if (frozenMap[it.barang_id]) {
        DB.toast(`Tidak bisa dibatalkan: ${it.nama_barang} sedang terkunci (Freeze Opname).`, 'error');
        return;
      }
    }

    const trxIdSet = new Set(doc.trx_ids || []);
    const nowIso = new Date().toISOString();

    for (const it of doc.items || []) {
      const brg = data.barang.find((b) => b.id === it.barang_id);
      if (brg) {
        const deltaRevert = doc.jenis === 'MASUK' ? -Number(it.qty || 0) : Number(it.qty || 0);
        brg.stok_saat_ini = Number(brg.stok_saat_ini || 0) + deltaRevert;
        brg.updated_at = nowIso;
      }
    }

    data.transaksi = (data.transaksi || []).filter((t) => {
      if (trxIdSet.size > 0) return !trxIdSet.has(t.id);
      return t.no_dokumen !== doc.nomor;
    });

    doc.status = 'DIBATALKAN';
    doc.cancelled_at = nowIso;
    doc.cancelled_by = getActorName();

    DB.saveData();
    DB.refreshAll();
    populateBarangPicker();
    renderHistory();
    DB.toast(`${doc.nomor} dibatalkan dan stok sudah dikembalikan.`);
  }

  // ==================== CETAK SBBK / SBM (PDF) ====================

  function printDoc(docId) {
    const doc = ensureHistoryArray(DB.getData()).find((h) => h.id === docId);
    if (!doc) {
      DB.toast('Dokumen tidak ditemukan.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const paper = getSelectedPaperSize();
    const showPrices = getShowPricesOption();
    const isMasuk = doc.jenis === 'MASUK';
    const judul = isMasuk
      ? 'SURAT BUKTI BARANG MASUK / PENERIMAAN (SBM)'
      : 'SURAT BUKTI BARANG KELUAR (SBBK)';
    const tglUpper = formatTanggalUpper(doc.tanggal);
    const items = doc.items || [];

    const rowsHtml = items
      .map(
        (it, idx) => `
          <tr>
            <td style="border:1px solid #000;padding:4px 5px;text-align:center;">${idx + 1}</td>
            <td style="border:1px solid #000;padding:4px 5px;font-family:monospace;font-size:8.5pt;">${DB.esc(it.kode_sku || '-')}</td>
            <td style="border:1px solid #000;padding:4px 6px;">${DB.esc(it.nama_barang)}</td>
            <td style="border:1px solid #000;padding:4px 5px;text-align:center;">${DB.esc(it.satuan)}</td>
            <td style="border:1px solid #000;padding:4px 5px;text-align:right;font-weight:bold;">${Number(it.qty).toLocaleString('id-ID')}</td>
            ${
              showPrices
                ? `<td style="border:1px solid #000;padding:4px 5px;text-align:right;">${Number(it.harga_satuan) === 0 ? '-' : Number(it.harga_satuan).toLocaleString('id-ID')}</td>
                   <td style="border:1px solid #000;padding:4px 6px;text-align:right;">${Number(it.subtotal) === 0 ? '-' : Number(it.subtotal).toLocaleString('id-ID')}</td>`
                : ''
            }
            <td style="border:1px solid #000;padding:4px 5px;font-size:8.5pt;">${DB.esc(it.catatan || '')}</td>
          </tr>
        `
      )
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <style>@page { size: ${paper === 'FOLIO' ? '215mm 330mm' : 'A4'} portrait; margin: 12mm 14mm; }</style>
      <div style="font-family:Arial,sans-serif;font-size:9.5pt;color:#000;">
        <div style="display:flex;align-items:center;gap:14px;border-bottom:4px double #000;padding-bottom:8px;margin-bottom:14px;">
          <img src="data:image/png;base64,${LOGO_SALATIGA_B64}" alt="Logo Pemkot Salatiga" style="width:84px;height:120px;object-fit:contain;flex-shrink:0;margin-top:-7px;" />
          <div style="flex:1;text-align:center;line-height:1.35;">
            <div style="font-size:12.5pt;letter-spacing:0.8px;">${DB.esc(cfg.pemda)}</div>
            <div style="font-size:15.5pt;font-weight:bold;">${DB.esc(cfg.instansiHeader)}</div>
            <div style="font-size:9pt;">${DB.esc(cfg.alamat)}</div>
            <div style="font-size:9pt;">${DB.esc(cfg.kontak)}</div>
            <div style="font-size:9pt;">${DB.esc(cfg.emailKop)}</div>
          </div>
        </div>

        <div style="text-align:center;margin-bottom:12px;">
          <div style="font-size:12pt;font-weight:bold;text-decoration:underline;">${judul}</div>
          <div style="font-size:10pt;margin-top:2px;">NOMOR : <strong>${DB.esc(doc.nomor)}</strong>${doc.status === 'DIBATALKAN' ? ' <span style="color:#b91c1c;">(DIBATALKAN)</span>' : ''}</div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:9.5pt;margin-bottom:10px;">
          <tr>
            <td style="width:165px;padding:2px 0;">Tanggal</td>
            <td style="width:12px;">:</td>
            <td>${DB.esc(formatTanggalPendek(doc.tanggal))}</td>
          </tr>
          <tr>
            <td style="padding:2px 0;">${isMasuk ? 'Asal / Penyedia' : 'Bidang / Unit Pengambil'}</td>
            <td>:</td>
            <td><strong>${DB.esc(doc.bidang)}</strong></td>
          </tr>
          <tr>
            <td style="padding:2px 0;">${isMasuk ? 'Nama Penyerah' : 'Nama Pengambil / Penerima'}</td>
            <td>:</td>
            <td>${DB.esc(doc.penerima)}${doc.penerima_nip && doc.penerima_nip !== '-' ? ` (NIP. ${DB.esc(doc.penerima_nip)})` : ''}</td>
          </tr>
          <tr>
            <td style="padding:2px 0;vertical-align:top;">Keperluan / Keterangan</td>
            <td style="vertical-align:top;">:</td>
            <td>${DB.esc(doc.keperluan || '-')}</td>
          </tr>
        </table>

        <table style="width:100%;border-collapse:collapse;font-size:9pt;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1.5px solid #000;padding:5px;width:30px;">NO</th>
              <th style="border:1.5px solid #000;padding:5px;width:138px;">KODE NUSP</th>
              <th style="border:1.5px solid #000;padding:5px;text-align:left;">URAIAN / NAMA BARANG</th>
              <th style="border:1.5px solid #000;padding:5px;width:58px;">SATUAN</th>
              <th style="border:1.5px solid #000;padding:5px;width:56px;">JUMLAH</th>
              ${
                showPrices
                  ? `<th style="border:1.5px solid #000;padding:5px;width:82px;">HARGA/UNIT</th>
                     <th style="border:1.5px solid #000;padding:5px;width:94px;">JUMLAH (Rp)</th>`
                  : ''
              }
              <th style="border:1.5px solid #000;padding:5px;width:105px;">KETERANGAN</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr style="font-weight:bold;background:#f8fafc;">
              <td colspan="4" style="border:1.5px solid #000;padding:5px 6px;">JUMLAH TOTAL (${items.length} jenis barang)</td>
              <td style="border:1.5px solid #000;padding:5px 5px;text-align:right;">${Number(doc.total_qty || 0).toLocaleString('id-ID')}</td>
              ${
                showPrices
                  ? `<td style="border:1.5px solid #000;padding:5px 5px;"></td>
                     <td style="border:1.5px solid #000;padding:5px 6px;text-align:right;">${Number(doc.total_nilai || 0) === 0 ? '-' : Number(doc.total_nilai).toLocaleString('id-ID')}</td>`
                  : ''
              }
              <td style="border:1.5px solid #000;padding:5px 5px;"></td>
            </tr>
          </tbody>
        </table>

        ${
          showPrices
            ? `<p style="font-size:9pt;margin-top:8px;"><strong>Terbilang:</strong> <em>${DB.esc(terbilangAngka(doc.total_nilai))} Rupiah</em></p>`
            : ''
        }

        <table style="width:100%;text-align:center;font-size:9.5pt;margin-top:20px;page-break-inside:avoid;">
          <tr>
            <td style="width:50%;"></td>
            <td style="width:50%;">${DB.esc(cfg.kota)},  ${DB.esc(tglUpper)}</td>
          </tr>
          <tr>
            <td style="vertical-align:top;padding-top:4px;">
              <div>${isMasuk ? 'Yang Menyerahkan,' : 'Yang Menerima / Pengambil,'}</div>
              <div style="font-size:8.5pt;">${DB.esc(doc.bidang)}</div>
              <div style="height:60px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${DB.esc(doc.penerima || '........................')}</div>
              <div>NIP. ${DB.esc(doc.penerima_nip || '-')}</div>
            </td>
            <td style="vertical-align:top;padding-top:4px;">
              <div>${isMasuk ? 'Yang Menerima,' : 'Yang Menyerahkan,'}</div>
              <div style="font-size:8.5pt;">Pembantu Pengurus Barang Pengguna</div>
              <div style="height:60px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pembantuNama)}</div>
              <div>NIP. ${DB.esc(cfg.pembantuNip)}</div>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top:16px;">
              <div>Mengetahui,</div>
              <div>Pengurus Barang Pengguna</div>
              <div style="height:58px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak1Nama)}</div>
              <div>NIP. ${DB.esc(cfg.pihak1Nip)}</div>
            </td>
          </tr>
        </table>
      </div>
    `;

    // Modal otomatis tersembunyi saat print karena class "no-print"
    setTimeout(() => window.print(), 160);
  }

  // ==================== EKSPOR SBBK KE EXCEL (.XLSX) ====================

  async function downloadDocExcel(docId) {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library ExcelJS belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const doc = ensureHistoryArray(DB.getData()).find((h) => h.id === docId);
    if (!doc) return;

    const cfg = getOfficialConfig();
    const paperSize = getSelectedPaperSize() === 'A4' ? 9 : 14;
    const showPrices = getShowPricesOption();
    const isMasuk = doc.jenis === 'MASUK';
    const tglUpper = formatTanggalUpper(doc.tanggal);
    const totalCols = showPrices ? 8 : 6;
    const lastColL = String.fromCharCode(64 + totalCols);
    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';

    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    const ws = wb.addWorksheet(isMasuk ? 'SBM' : 'SBBK', {
      pageSetup: {
        paperSize,
        orientation: 'portrait',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        margins: { left: 0.5, right: 0.45, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.2 }
      }
    });

    ws.columns = showPrices
      ? [
          { width: 5 },  // A: No
          { width: 22 }, // B: Kode
          { width: 34 }, // C: Uraian
          { width: 10 }, // D: Satuan
          { width: 10 }, // E: Jumlah
          { width: 13 }, // F: Harga
          { width: 16 }, // G: Total Rp
          { width: 18 }  // H: Ket
        ]
      : [
          { width: 5 },
          { width: 24 },
          { width: 42 },
          { width: 11 },
          { width: 11 },
          { width: 22 }
        ];

    const logoId = wb.addImage({ base64: LOGO_SALATIGA_B64, extension: 'png' });
    ws.addImage(logoId, {
      tl: { col: 0.15, row: 0.0 },
      ext: { width: 84, height: 120 }
    });

    const kopLines = [
      { row: 1, text: cfg.pemda, font: { name: 'Arial', size: 13 }, height: 20 },
      { row: 2, text: cfg.instansiHeader, font: { name: 'Arial', size: 16, bold: true }, height: 24 },
      { row: 3, text: cfg.alamat, font: { name: 'Arial', size: 10 }, height: 16 },
      { row: 4, text: cfg.kontak, font: { name: 'Arial', size: 10 }, height: 16 },
      { row: 5, text: cfg.emailKop, font: { name: 'Arial', size: 10 }, height: 16 }
    ];
    for (const kl of kopLines) {
      ws.mergeCells(`B${kl.row}:${lastColL}${kl.row}`);
      const c = ws.getCell(`B${kl.row}`);
      c.value = kl.text;
      c.font = kl.font;
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getRow(kl.row).height = kl.height;
    }
    ws.getRow(6).height = 8;
    for (let c = 1; c <= totalCols; c++) {
      ws.getCell(6, c).border = { bottom: { style: 'double', color: { argb: 'FF000000' } } };
    }

    ws.mergeCells(`A8:${lastColL}8`);
    ws.getCell('A8').value = isMasuk
      ? 'SURAT BUKTI BARANG MASUK / PENERIMAAN (SBM)'
      : 'SURAT BUKTI BARANG KELUAR (SBBK)';
    ws.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells(`A9:${lastColL}9`);
    ws.getCell('A9').value = `NOMOR : ${doc.nomor}`;
    ws.getCell('A9').font = { name: 'Arial', size: 10, bold: true };
    ws.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    const meta = [
      { r: 11, label: 'Tanggal', val: `: ${formatTanggalPendek(doc.tanggal)}` },
      { r: 12, label: isMasuk ? 'Asal / Penyedia' : 'Bidang / Unit', val: `: ${doc.bidang}` },
      {
        r: 13,
        label: isMasuk ? 'Nama Penyerah' : 'Nama Pengambil',
        val: `: ${doc.penerima}${doc.penerima_nip && doc.penerima_nip !== '-' ? ` (NIP. ${doc.penerima_nip})` : ''}`
      },
      { r: 14, label: 'Keperluan', val: `: ${doc.keperluan || '-'}` }
    ];
    for (const m of meta) {
      ws.mergeCells(`A${m.r}:B${m.r}`);
      ws.mergeCells(`C${m.r}:${lastColL}${m.r}`);
      ws.getCell(`A${m.r}`).value = m.label;
      ws.getCell(`A${m.r}`).font = { name: 'Calibri', size: 10, bold: true };
      ws.getCell(`C${m.r}`).value = m.val;
      ws.getCell(`C${m.r}`).font = { name: 'Calibri', size: 10 };
      ws.getRow(m.r).height = 17;
    }

    const headers = showPrices
      ? ['NO', 'KODE NUSP', 'URAIAN / NAMA BARANG', 'SATUAN', 'JUMLAH', 'HARGA/UNIT', 'JUMLAH (Rp)', 'KETERANGAN']
      : ['NO', 'KODE NUSP', 'URAIAN / NAMA BARANG', 'SATUAN', 'JUMLAH', 'KETERANGAN'];

    ws.getRow(16).height = 22;
    for (let c = 1; c <= totalCols; c++) {
      const cell = ws.getCell(16, c);
      cell.value = headers[c - 1];
      cell.font = { name: 'Calibri', size: 10, bold: true };
      cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === totalCols ? { style: 'medium' } : { style: 'thin' }
      };
    }

    const items = doc.items || [];
    const startR = 17;
    items.forEach((it, idx) => {
      const r = startR + idx;
      const isLast = idx === items.length - 1;
      ws.getRow(r).height = 18;
      ws.getCell(r, 1).value = idx + 1;
      ws.getCell(r, 2).value = it.kode_sku || '';
      ws.getCell(r, 3).value = it.nama_barang || '';
      ws.getCell(r, 4).value = it.satuan || '';
      ws.getCell(r, 5).value = Number(it.qty || 0);
      ws.getCell(r, 5).numFmt = '#,##0';

      if (showPrices) {
        ws.getCell(r, 6).value = Number(it.harga_satuan || 0);
        ws.getCell(r, 7).value = { formula: `E${r}*F${r}`, result: Number(it.subtotal || 0) };
        ws.getCell(r, 8).value = it.catatan || '';
        ws.getCell(r, 6).numFmt = accountingFmt;
        ws.getCell(r, 7).numFmt = accountingFmt;
      } else {
        ws.getCell(r, 6).value = it.catatan || '';
      }

      for (let c = 1; c <= totalCols; c++) {
        const cell = ws.getCell(r, c);
        cell.font = { name: 'Calibri', size: 10 };
        cell.alignment = {
          horizontal: c === 1 || c === 4 ? 'center' : c === 5 || (showPrices && (c === 6 || c === 7)) ? 'right' : 'left',
          vertical: 'middle',
          wrapText: c === 3 || c === totalCols
        };
        cell.border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === totalCols ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    const totR = items.length > 0 ? startR + items.length : startR + 1;
    ws.getRow(totR).height = 20;
    ws.mergeCells(`A${totR}:D${totR}`);
    ws.getCell(totR, 1).value = `JUMLAH TOTAL (${items.length} jenis barang)`;
    ws.getCell(totR, 5).value = items.length > 0 ? { formula: `SUM(E${startR}:E${totR - 1})`, result: doc.total_qty } : 0;
    ws.getCell(totR, 5).numFmt = '#,##0';
    if (showPrices) {
      ws.getCell(totR, 7).value = items.length > 0 ? { formula: `SUM(G${startR}:G${totR - 1})`, result: doc.total_nilai } : 0;
      ws.getCell(totR, 7).numFmt = accountingFmt;
    }
    for (let c = 1; c <= totalCols; c++) {
      const cell = ws.getCell(totR, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.alignment = { horizontal: c === 5 || (showPrices && c === 7) ? 'right' : 'left', vertical: 'middle' };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === totalCols ? { style: 'medium' } : { style: 'thin' }
      };
    }

    let sigStart = totR + 2;
    if (showPrices) {
      ws.mergeCells(`A${totR + 1}:${lastColL}${totR + 1}`);
      ws.getCell(`A${totR + 1}`).value = `Terbilang: ${terbilangAngka(doc.total_nilai)} Rupiah`;
      ws.getCell(`A${totR + 1}`).font = { name: 'Calibri', size: 10, italic: true, bold: true };
      sigStart = totR + 3;
    }

    const rightStartL = showPrices ? 'F' : 'E';
    ws.mergeCells(`${rightStartL}${sigStart}:${lastColL}${sigStart}`);
    ws.getCell(`${rightStartL}${sigStart}`).value = `${cfg.kota},  ${tglUpper}`;
    ws.getCell(`${rightStartL}${sigStart}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${sigStart}`).font = { name: 'Calibri', size: 10 };

    ws.mergeCells(`A${sigStart + 1}:C${sigStart + 1}`);
    ws.getCell(`A${sigStart + 1}`).value = isMasuk ? 'Yang Menyerahkan,' : 'Yang Menerima / Pengambil,';
    ws.getCell(`A${sigStart + 1}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 1}`).font = { name: 'Calibri', size: 10 };

    ws.mergeCells(`${rightStartL}${sigStart + 1}:${lastColL}${sigStart + 1}`);
    ws.getCell(`${rightStartL}${sigStart + 1}`).value = isMasuk ? 'Yang Menerima,' : 'Yang Menyerahkan,';
    ws.getCell(`${rightStartL}${sigStart + 1}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${sigStart + 1}`).font = { name: 'Calibri', size: 10 };

    ws.mergeCells(`A${sigStart + 2}:C${sigStart + 2}`);
    ws.getCell(`A${sigStart + 2}`).value = doc.bidang;
    ws.getCell(`A${sigStart + 2}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 2}`).font = { name: 'Calibri', size: 9 };

    ws.mergeCells(`${rightStartL}${sigStart + 2}:${lastColL}${sigStart + 2}`);
    ws.getCell(`${rightStartL}${sigStart + 2}`).value = 'Pembantu Pengurus Barang Pengguna';
    ws.getCell(`${rightStartL}${sigStart + 2}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${sigStart + 2}`).font = { name: 'Calibri', size: 9 };

    ws.mergeCells(`A${sigStart + 6}:C${sigStart + 6}`);
    ws.getCell(`A${sigStart + 6}`).value = doc.penerima || '-';
    ws.getCell(`A${sigStart + 6}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 6}`).font = { name: 'Calibri', size: 10, bold: true, underline: true };

    ws.mergeCells(`${rightStartL}${sigStart + 6}:${lastColL}${sigStart + 6}`);
    ws.getCell(`${rightStartL}${sigStart + 6}`).value = cfg.pembantuNama;
    ws.getCell(`${rightStartL}${sigStart + 6}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${sigStart + 6}`).font = { name: 'Calibri', size: 10, bold: true, underline: true };

    ws.mergeCells(`A${sigStart + 7}:C${sigStart + 7}`);
    ws.getCell(`A${sigStart + 7}`).value = `NIP. ${doc.penerima_nip || '-'}`;
    ws.getCell(`A${sigStart + 7}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 7}`).font = { name: 'Calibri', size: 9.5 };

    ws.mergeCells(`${rightStartL}${sigStart + 7}:${lastColL}${sigStart + 7}`);
    ws.getCell(`${rightStartL}${sigStart + 7}`).value = `NIP. ${cfg.pembantuNip}`;
    ws.getCell(`${rightStartL}${sigStart + 7}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${sigStart + 7}`).font = { name: 'Calibri', size: 9.5 };

    ws.mergeCells(`A${sigStart + 9}:${lastColL}${sigStart + 9}`);
    ws.getCell(`A${sigStart + 9}`).value = 'Mengetahui,';
    ws.getCell(`A${sigStart + 9}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 9}`).font = { name: 'Calibri', size: 10 };

    ws.mergeCells(`A${sigStart + 10}:${lastColL}${sigStart + 10}`);
    ws.getCell(`A${sigStart + 10}`).value = 'Pengurus Barang Pengguna';
    ws.getCell(`A${sigStart + 10}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 10}`).font = { name: 'Calibri', size: 9.5 };

    ws.mergeCells(`A${sigStart + 14}:${lastColL}${sigStart + 14}`);
    ws.getCell(`A${sigStart + 14}`).value = cfg.pihak1Nama;
    ws.getCell(`A${sigStart + 14}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 14}`).font = { name: 'Calibri', size: 10, bold: true, underline: true };

    ws.mergeCells(`A${sigStart + 15}:${lastColL}${sigStart + 15}`);
    ws.getCell(`A${sigStart + 15}`).value = `NIP. ${cfg.pihak1Nip}`;
    ws.getCell(`A${sigStart + 15}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${sigStart + 15}`).font = { name: 'Calibri', size: 9.5 };

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeNo = String(doc.nomor || 'SBBK').replace(/[^a-zA-Z0-9]+/g, '-');
    const filename = `${safeNo}.xlsx`;
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    DB.toast(`File ${filename} berhasil diunduh (kertas ${paperSize === 14 ? 'F4/Folio' : 'A4'}).`);
  }

  // ==================== INISIALISASI ====================

  function boot() {
    injectUI();
    setTimeout(injectUI, 250);

    if (window.DB && typeof DB.refreshAll === 'function' && !DB.refreshAll._sbbkPatched) {
      const origRefresh = DB.refreshAll.bind(DB);
      const wrapped = function () {
        const res = origRefresh();
        try {
          injectUI();
          updateBadges();
          if (!document.getElementById('modal-sbbk-keranjang')?.classList.contains('hidden')) {
            populateBarangPicker();
          }
        } catch {
          // Jangan ganggu refresh utama
        }
        return res;
      };
      wrapped._sbbkPatched = true;
      DB.refreshAll = wrapped;
    }
  }

  window.SbbkKeranjang = {
    openModal,
    closeModal,
    setTab,
    setJenis,
    onTanggalChange,
    refreshAutoNomor,
    onBidangChange,
    toggleCamera,
    submitCodeInput,
    addFromPicker,
    stepQty,
    setQty,
    setItemCatatan,
    removeCartItem,
    clearCart,
    saveTransactionBatch,
    setHistoryFilter,
    requestCancelDoc,
    printDoc,
    downloadDocExcel
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
