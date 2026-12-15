(function () {
  let html5QrCode = null;
  let isScannerOpen = false;
  let scanCooldown = false;
  let scanJenis = 'KELUAR'; // 'KELUAR' | 'MASUK'
  let scanMode = 'CEPAT';   // 'CEPAT' | 'KONFIRMASI'
  let lastAutoTrxId = null;
  let printSelection = {};  // { barangId: qty }
  let printSearch = '';

  function getActiveBarang() {
    return DB.getData().barang.filter((b) => b.is_active !== false);
  }

  // Ambil kode utama label: utamakan Kode NUSP (kode_sku), fallback ke barcode atau kode darurat
  function getLabelCode(brg) {
    const sku = String(brg?.kode_sku || '').trim();
    if (sku) return sku;
    const bc = String(brg?.barcode || '').trim();
    if (bc) return bc;
    return `NUSP-${String(brg?.id || 'ITEM').slice(-6).toUpperCase()}`;
  }

  function playBeep(isError = false) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isError ? 'sawtooth' : 'sine';
      osc.frequency.value = isError ? 240 : 1150;
      gain.gain.value = 0.12;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        osc.stop();
        ctx.close();
      }, isError ? 220 : 110);
    } catch {
      // Abaikan jika browser membatasi audio otomatis
    }
  }

  function injectUI() {
    // 1. Tombol cepat Scan Masuk/Keluar di Dashboard
    const dashBtn = document.querySelector('#page-dashboard button[onclick*="switchPage(\'opname\')"]');
    if (dashBtn && !document.getElementById('btn-dash-scan-mutasi')) {
      const wrap = document.createElement('div');
      wrap.className = 'flex flex-wrap gap-2';
      dashBtn.parentElement?.insertBefore(wrap, dashBtn);

      const scanBtn = document.createElement('button');
      scanBtn.id = 'btn-dash-scan-mutasi';
      scanBtn.type = 'button';
      scanBtn.onclick = () => window.BarcodeMutasi.openScanner('KELUAR');
      scanBtn.className =
        'inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition';
      scanBtn.innerHTML = '<i data-lucide="scan-barcode" class="w-4 h-4"></i> Scan Masuk / Keluar';

      wrap.appendChild(scanBtn);
      wrap.appendChild(dashBtn);
    }

    // 2. Tombol Cetak Barcode di halaman Master Barang
    const addBrgBtn = document.querySelector('#page-barang button[onclick*="openBarangModal"]');
    if (addBrgBtn && !document.getElementById('btn-open-print-barcode')) {
      if (addBrgBtn.parentElement) addBrgBtn.parentElement.classList.add('flex-wrap');
      const btn = document.createElement('button');
      btn.id = 'btn-open-print-barcode';
      btn.type = 'button';
      btn.onclick = () => window.BarcodeMutasi.openPrintModal();
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="printer" class="w-4 h-4"></i> Cetak Barcode NUSP';
      addBrgBtn.parentElement?.insertBefore(btn, addBrgBtn);
    }

    // 3. Bar Aksi Scan & Cetak di halaman Mutasi Stok
    const formMutasi = document.getElementById('form-mutasi');
    if (formMutasi && !document.getElementById('mutasi-barcode-bar')) {
      const bar = document.createElement('div');
      bar.id = 'mutasi-barcode-bar';
      bar.className =
        'bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3';
      bar.innerHTML = `
        <div>
          <p class="font-semibold text-sm flex items-center gap-2">
            <i data-lucide="scan-barcode" class="w-4 h-4 text-emerald-400"></i>
            Pencatatan Cepat via Scan Barcode / QR (Kode NUSP)
          </p>
          <p class="text-xs text-slate-300 mt-0.5">Scan label NUSP pada barang untuk langsung mencatat barang keluar atau barang masuk.</p>
        </div>
        <div class="flex flex-wrap gap-2 shrink-0">
          <button type="button" onclick="BarcodeMutasi.openScanner('KELUAR')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="arrow-up-right" class="w-4 h-4"></i> Scan Keluar (-)
          </button>
          <button type="button" onclick="BarcodeMutasi.openScanner('MASUK')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="arrow-down-left" class="w-4 h-4"></i> Scan Masuk (+)
          </button>
          <button type="button" onclick="BarcodeMutasi.openPrintModal()" class="inline-flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-medium rounded-lg">
            <i data-lucide="printer" class="w-4 h-4"></i> Cetak Label NUSP
          </button>
        </div>
      `;
      formMutasi.parentElement?.insertBefore(bar, formMutasi);
    }

    // 4. Modal Cetak Label Barcode / QR berbasis Kode NUSP
    if (!document.getElementById('modal-print-barcode')) {
      const modal = document.createElement('div');
      modal.id = 'modal-print-barcode';
      modal.className =
        'no-print hidden fixed inset-0 z-[56] bg-slate-900/70 flex items-center justify-center p-3 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between gap-2">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Cetak Label Barcode / QR (Kode NUSP)</h3>
              <p class="text-xs text-slate-500">Setiap stiker dicetak langsung menggunakan Kode NUSP barang.</p>
            </div>
            <button type="button" onclick="BarcodeMutasi.closePrintModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="p-3 bg-slate-50 border-b border-slate-200 space-y-2.5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Format Label NUSP</label>
                <select id="print-format" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white">
                  <option value="QR">QR Code NUSP (Disarankan — Cepat Di-scan HP)</option>
                  <option value="CODE128">Barcode Garis Code 128 (Kode NUSP)</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-1">Ukuran Stiker di Kertas A4</label>
                <select id="print-cols" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white">
                  <option value="3">Sedang — 3 Label per Baris (Standar)</option>
                  <option value="4">Kecil — 4 Label per Baris (ATK/Botol)</option>
                  <option value="2">Besar — 2 Label per Baris (Dus/Rak)</option>
                </select>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-2">
              <input id="print-search-input" type="text" oninput="BarcodeMutasi.onPrintSearch(this.value)" placeholder="Cari nama barang, Kode NUSP, atau rak..." class="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white" />
              <div class="flex gap-1.5 shrink-0">
                <button type="button" onclick="BarcodeMutasi.selectAllPrint(1)" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-xs font-medium rounded-lg">
                  Pilih Semua (1x)
                </button>
                <button type="button" onclick="BarcodeMutasi.selectAllPrint('STOK')" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-xs font-medium rounded-lg">
                  Sesuai Stok
                </button>
                <button type="button" onclick="BarcodeMutasi.clearPrintSelection()" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-xs font-medium rounded-lg text-red-600">
                  Reset
                </button>
              </div>
            </div>
          </div>

          <div id="print-barang-list" class="flex-1 overflow-y-auto p-3 space-y-2 min-h-[220px]"></div>

          <div class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p id="print-summary-text" class="text-xs text-slate-600">0 label siap dicetak.</p>
            <div class="flex justify-end gap-2">
              <button type="button" onclick="BarcodeMutasi.closePrintModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
                Batal
              </button>
              <button type="button" onclick="BarcodeMutasi.executePrint()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold">
                <i data-lucide="printer" class="w-4 h-4"></i> Cetak / Simpan PDF
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 5. Modal Scanner Khusus Mutasi Masuk / Keluar
    if (!document.getElementById('modal-mutasi-scanner')) {
      const modal = document.createElement('div');
      modal.id = 'modal-mutasi-scanner';
      modal.className =
        'no-print hidden fixed inset-0 z-[57] bg-slate-900/80 flex items-center justify-center p-3 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-md w-full max-h-[94vh] overflow-y-auto p-4 shadow-xl space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-slate-900 flex items-center gap-2 text-base">
              <i data-lucide="scan-barcode" class="w-5 h-5 text-emerald-600"></i> Scan Mutasi Stok (NUSP)
            </h3>
            <button type="button" onclick="BarcodeMutasi.closeScanner()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button id="scan-tab-keluar" type="button" onclick="BarcodeMutasi.setScanJenis('KELUAR')" class="py-2 rounded-lg text-xs font-bold border transition">
              Barang Keluar (-)
            </button>
            <button id="scan-tab-masuk" type="button" onclick="BarcodeMutasi.setScanJenis('MASUK')" class="py-2 rounded-lg text-xs font-bold border transition">
              Barang Masuk (+)
            </button>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <label class="text-xs font-semibold text-slate-700">Cara Pencatatan:</label>
              <select id="scan-mode-select" onchange="BarcodeMutasi.setScanMode(this.value)" class="px-2.5 py-1 border border-slate-300 rounded-md text-xs bg-white font-medium">
                <option value="CEPAT">Otomatis (1x Scan = 1 Satuan)</option>
                <option value="KONFIRMASI">Konfirmasi (Isi Jumlah Manual)</option>
              </select>
            </div>
            <div id="scan-fast-fields" class="grid grid-cols-2 gap-2">
              <input id="scan-fast-dokumen" type="text" placeholder="No. Bon / Nota (opsional)" class="px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white" />
              <input id="scan-fast-ket" type="text" placeholder="Pengambil / Keperluan" class="px-2.5 py-1.5 border border-slate-300 rounded-md text-xs bg-white" />
            </div>
          </div>

          <div id="mutasi-qr-reader" class="w-full rounded-lg overflow-hidden bg-black min-h-[230px]"></div>

          <div id="scan-last-feedback" class="hidden p-3 rounded-lg border text-xs space-y-1.5"></div>

          <form onsubmit="BarcodeMutasi.submitManualCode(event)" class="flex gap-1.5 pt-1 border-t border-slate-100">
            <input id="scan-manual-code" type="text" placeholder="Atau ketik / scan USB Kode NUSP..." class="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs" />
            <button type="submit" class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shrink-0">
              Proses
            </button>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  // ==================== CETAK BARCODE / QR BERBASIS NUSP ====================

  function openPrintModal() {
    injectUI();
    const items = getActiveBarang();
    if (items.length === 0) {
      DB.toast('Belum ada data barang di Master Barang.', 'warning');
      return;
    }
    printSearch = '';
    const searchInput = document.getElementById('print-search-input');
    if (searchInput) searchInput.value = '';
    renderPrintList();
    document.getElementById('modal-print-barcode')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closePrintModal() {
    document.getElementById('modal-print-barcode')?.classList.add('hidden');
  }

  function onPrintSearch(val) {
    printSearch = val;
    renderPrintList();
  }

  function togglePrintItem(id, checked) {
    if (checked) {
      printSelection[id] = Math.max(1, Number(printSelection[id] || 1));
    } else {
      delete printSelection[id];
    }
    renderPrintList();
  }

  function setPrintQty(id, val) {
    const qty = Math.max(1, Math.min(200, Math.floor(Number(val) || 1)));
    printSelection[id] = qty;
    updatePrintSummary();
  }

  function selectAllPrint(mode) {
    const items = getActiveBarang();
    for (const b of items) {
      if (mode === 'STOK') {
        const s = Math.floor(Number(b.stok_saat_ini || 0));
        if (s > 0) printSelection[b.id] = Math.min(200, s);
      } else {
        printSelection[b.id] = 1;
      }
    }
    renderPrintList();
  }

  function clearPrintSelection() {
    printSelection = {};
    renderPrintList();
  }

  function updatePrintSummary() {
    const el = document.getElementById('print-summary-text');
    if (!el) return;
    const entries = Object.entries(printSelection).filter(([, qty]) => qty > 0);
    const totalLabels = entries.reduce((sum, [, qty]) => sum + Number(qty || 0), 0);
    el.innerHTML = `<strong>${entries.length}</strong> jenis barang dipilih — total <strong>${totalLabels}</strong> stiker NUSP siap dicetak.`;
  }

  function renderPrintList() {
    const container = document.getElementById('print-barang-list');
    if (!container) return;

    const q = printSearch.trim().toLowerCase();
    const items = getActiveBarang()
      .filter((b) => {
        if (!q) return true;
        return [b.kode_sku, b.barcode, b.nama_barang, b.lokasi_rak, b.kategori]
          .join(' ')
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => a.nama_barang.localeCompare(b.nama_barang, 'id'));

    if (items.length === 0) {
      container.innerHTML = `<p class="text-center text-sm text-slate-400 py-8">Barang tidak ditemukan.</p>`;
      updatePrintSummary();
      return;
    }

    container.innerHTML = items
      .map((b) => {
        const isChecked = Object.prototype.hasOwnProperty.call(printSelection, b.id);
        const qty = isChecked ? printSelection[b.id] : 1;
        const labelCode = getLabelCode(b);
        return `
          <div class="p-2.5 rounded-lg border ${isChecked ? 'border-indigo-300 bg-indigo-50/40' : 'border-slate-200'} flex items-center justify-between gap-3">
            <label class="flex items-start gap-2.5 min-w-0 flex-1 cursor-pointer">
              <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="BarcodeMutasi.togglePrintItem('${b.id}', this.checked)" class="mt-1 rounded text-indigo-600" />
              <div class="min-w-0">
                <p class="font-semibold text-sm text-slate-900 truncate">${DB.esc(b.nama_barang)}</p>
                <p class="text-[11px] text-slate-500">
                  Kode NUSP: <strong class="font-mono text-indigo-700">${DB.esc(labelCode)}</strong> •
                  Stok: ${b.stok_saat_ini} ${DB.esc(b.satuan)}
                </p>
              </div>
            </label>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[11px] text-slate-500">Qty:</span>
              <input
                type="number"
                min="1"
                max="200"
                value="${qty}"
                ${isChecked ? '' : 'disabled'}
                oninput="BarcodeMutasi.setPrintQty('${b.id}', this.value)"
                class="w-16 px-2 py-1 border border-slate-300 rounded text-xs text-center font-semibold ${isChecked ? 'bg-white' : 'bg-slate-100 text-slate-400'}"
              />
            </div>
          </div>
        `;
      })
      .join('');

    updatePrintSummary();
  }

  function makeCodeImage(codeValue, format) {
    if (format === 'QR') {
      if (typeof qrcode === 'undefined') {
        throw new Error('Library QR Code belum termuat. Coba refresh halaman.');
      }
      const qr = qrcode(0, 'M');
      qr.addData(codeValue);
      qr.make();
      return qr.createDataURL(4, 2);
    }

    if (typeof JsBarcode === 'undefined') {
      throw new Error('Library JsBarcode belum termuat. Coba refresh halaman.');
    }
    const canvas = document.createElement('canvas');
    const safeCode = String(codeValue).replace(/[^\x20-\x7E]/g, '') || '1.1.7.01';
    JsBarcode(canvas, safeCode, {
      format: 'CODE128',
      width: 1.6,
      height: 42,
      displayValue: false,
      margin: 4,
      background: '#ffffff',
      lineColor: '#000000'
    });
    return canvas.toDataURL('image/png');
  }

  function executePrint() {
    const entries = Object.entries(printSelection).filter(([, qty]) => Number(qty) > 0);
    if (entries.length === 0) {
      DB.toast('Centang minimal 1 barang untuk dicetak labelnya.', 'warning');
      return;
    }

    const format = document.getElementById('print-format')?.value || 'QR';
    const cols = Number(document.getElementById('print-cols')?.value || 3);
    const data = DB.getData();

    const labelList = [];
    try {
      for (const [barangId, qty] of entries) {
        const brg = data.barang.find((b) => b.id === barangId);
        if (!brg) continue;

        const nuspCode = getLabelCode(brg);
        const imgSrc = makeCodeImage(nuspCode, format);
        const count = Math.max(1, Math.min(200, Math.floor(Number(qty))));
        for (let i = 0; i < count; i++) {
          labelList.push({ brg, nuspCode, imgSrc });
        }
      }
    } catch (err) {
      DB.toast(err?.message || 'Gagal membuat gambar label NUSP.', 'error');
      return;
    }

    const instansi = data.profile.instansi || 'Instansi Pemerintahan';
    const isQr = format === 'QR';

    const cardsHtml = labelList
      .map(
        ({ brg, nuspCode, imgSrc }) => `
        <div style="border:1px dashed #64748b;border-radius:6px;padding:8px;text-align:center;page-break-inside:avoid;break-inside:avoid;background:#ffffff;display:flex;flex-direction:column;justify-content:space-between;align-items:center;">
          <div style="width:100%;">
            <div style="font-size:8px;color:#475569;text-transform:uppercase;letter-spacing:0.3px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;">${DB.esc(instansi)}</div>
            <div style="font-size:10.5px;font-weight:700;color:#0f172a;line-height:1.25;margin:3px 0 2px;max-height:26px;overflow:hidden;">${DB.esc(brg.nama_barang)}</div>
            <div style="font-size:8.5px;color:#475569;margin-bottom:4px;">${DB.esc(brg.lokasi_rak || brg.kategori)} • ${DB.esc(brg.satuan)}</div>
          </div>
          <img src="${imgSrc}" alt="${DB.esc(nuspCode)}" style="${isQr ? 'width:82px;height:82px;' : 'max-width:100%;height:48px;object-fit:contain;'}margin:2px auto;" />
          <div style="font-family:monospace;font-size:9px;font-weight:700;color:#0f172a;margin-top:3px;word-break:break-all;">NUSP: ${DB.esc(nuspCode)}</div>
        </div>
      `
      )
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <div style="font-family:Arial,sans-serif;padding:4px;">
        <div style="display:grid;grid-template-columns:repeat(${cols}, minmax(0, 1fr));gap:8px;">
          ${cardsHtml}
        </div>
      </div>
    `;

    closePrintModal();
    setTimeout(() => window.print(), 180);
  }

  // ==================== SCANNER MUTASI MASUK / KELUAR ====================

  function updateScannerTabs() {
    const btnKeluar = document.getElementById('scan-tab-keluar');
    const btnMasuk = document.getElementById('scan-tab-masuk');
    const fastFields = document.getElementById('scan-fast-fields');
    const modeSel = document.getElementById('scan-mode-select');

    if (modeSel) modeSel.value = scanMode;
    if (fastFields) fastFields.classList.toggle('hidden', scanMode !== 'CEPAT');

    if (btnKeluar) {
      btnKeluar.className =
        scanJenis === 'KELUAR'
          ? 'py-2 rounded-lg text-xs font-bold border bg-red-600 text-white border-red-600 transition'
          : 'py-2 rounded-lg text-xs font-bold border bg-white text-slate-600 border-slate-300 hover:bg-slate-50 transition';
    }
    if (btnMasuk) {
      btnMasuk.className =
        scanJenis === 'MASUK'
          ? 'py-2 rounded-lg text-xs font-bold border bg-emerald-600 text-white border-emerald-600 transition'
          : 'py-2 rounded-lg text-xs font-bold border bg-white text-slate-600 border-slate-300 hover:bg-slate-50 transition';
    }
  }

  function setScanJenis(jenis) {
    scanJenis = jenis === 'MASUK' ? 'MASUK' : 'KELUAR';
    updateScannerTabs();
  }

  function setScanMode(mode) {
    scanMode = mode === 'KONFIRMASI' ? 'KONFIRMASI' : 'CEPAT';
    updateScannerTabs();
  }

  function showScanFeedback(type, htmlContent) {
    const box = document.getElementById('scan-last-feedback');
    if (!box) return;
    const styles = {
      success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      error: 'bg-red-50 border-red-200 text-red-900',
      warning: 'bg-amber-50 border-amber-200 text-amber-900',
      info: 'bg-blue-50 border-blue-200 text-blue-900'
    };
    box.className = `p-3 rounded-lg border text-xs space-y-1.5 ${styles[type] || styles.info}`;
    box.innerHTML = htmlContent;
    box.classList.remove('hidden');
  }

  function openScanner(defaultJenis = 'KELUAR') {
    injectUI();
    if (typeof Html5Qrcode === 'undefined') {
      DB.toast('Library kamera scanner belum termuat.', 'error');
      return;
    }

    scanJenis = defaultJenis === 'MASUK' ? 'MASUK' : 'KELUAR';
    scanCooldown = false;
    lastAutoTrxId = null;
    updateScannerTabs();

    const fb = document.getElementById('scan-last-feedback');
    if (fb) fb.classList.add('hidden');

    const modal = document.getElementById('modal-mutasi-scanner');
    const readerEl = document.getElementById('mutasi-qr-reader');
    if (!modal || !readerEl) return;

    readerEl.innerHTML = '';
    modal.classList.remove('hidden');
    isScannerOpen = true;

    try {
      html5QrCode = new Html5Qrcode('mutasi-qr-reader', {
        experimentalFeatures: { useBarCodeDetectorIfSupported: true }
      });
    } catch {
      html5QrCode = new Html5Qrcode('mutasi-qr-reader');
    }

    const config = { fps: 10, qrbox: { width: 250, height: 150 } };

    html5QrCode
      .start({ facingMode: 'environment' }, config, onMutasiScan, () => {})
      .catch(() => {
        html5QrCode
          .start({ facingMode: 'user' }, config, onMutasiScan, () => {})
          .catch(() => {
            readerEl.innerHTML = `
              <div class="p-5 text-center text-white text-xs space-y-1.5">
                <p class="font-semibold text-amber-300">Kamera tidak dapat diakses.</p>
                <p class="text-slate-300">Izinkan akses kamera di browser HP, atau ketik/scan Kode NUSP di kolom bawah.</p>
              </div>
            `;
          });
      });

    if (window.lucide) lucide.createIcons();
  }

  async function closeScanner() {
    isScannerOpen = false;
    if (html5QrCode) {
      try {
        if (html5QrCode.isScanning) {
          await html5QrCode.stop();
        }
        html5QrCode.clear();
      } catch {
        // Abaikan error penutupan kamera
      }
      html5QrCode = null;
    }
    document.getElementById('modal-mutasi-scanner')?.classList.add('hidden');
  }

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

  function processScannedCode(rawCode) {
    const code = String(rawCode || '').trim();
    if (!code) return;

    const brg = findBarangByCode(code);
    if (!brg) {
      playBeep(true);
      showScanFeedback(
        'warning',
        `<p><strong>Kode NUSP "${DB.esc(code)}" tidak ditemukan</strong> di Master Barang aktif.</p>
         <p class="text-[11px]">Pastikan barang sudah ditambahkan ke Master Barang di perangkat ini atau sudah tersinkron.</p>`
      );
      return;
    }

    const frozenSesi = DB.getFrozenBarangMap()[brg.id];
    if (frozenSesi) {
      playBeep(true);
      showScanFeedback(
        'error',
        `<p><strong>Transaksi Diblokir (Freeze Stock)!</strong></p>
         <p>${DB.esc(brg.nama_barang)} sedang dalam sesi opname <strong>${DB.esc(frozenSesi.kode_sesi)}</strong>.</p>`
      );
      return;
    }

    // MODE KONFIRMASI: tutup kamera, pindah ke halaman Mutasi, isi barang otomatis
    if (scanMode === 'KONFIRMASI') {
      playBeep(false);
      closeScanner().then(() => {
        DB.switchPage('mutasi');
        const selBrg = document.getElementById('mutasi-barang-id');
        const selJenis = document.getElementById('mutasi-jenis');
        const inpJumlah = document.getElementById('mutasi-jumlah');
        if (selBrg) selBrg.value = brg.id;
        if (selJenis) selJenis.value = scanJenis;
        if (inpJumlah) {
          inpJumlah.value = '1';
          setTimeout(() => {
            inpJumlah.focus();
            inpJumlah.select();
          }, 80);
        }
        window.MasterApp?.checkMutasiFreeze();
        DB.toast(`Terdeteksi: ${brg.nama_barang}. Silakan cek jumlah lalu klik Simpan.`, 'info');
      });
      return;
    }

    // MODE CEPAT: langsung catat +1 MASUK atau -1 KELUAR otomatis
    const data = DB.getData();
    const saldoSebelum = Number(brg.stok_saat_ini || 0);

    if (scanJenis === 'KELUAR' && saldoSebelum < 1) {
      playBeep(true);
      showScanFeedback(
        'error',
        `<p><strong>Stok Habis!</strong> ${DB.esc(brg.nama_barang)} bersaldo <strong>0 ${DB.esc(brg.satuan)}</strong>.</p>`
      );
      return;
    }

    const delta = scanJenis === 'MASUK' ? 1 : -1;
    const saldoSesudah = saldoSebelum + delta;
    const now = new Date().toISOString();
    const noDok = (document.getElementById('scan-fast-dokumen')?.value || '').trim() || 'SCAN-NUSP';
    const ket =
      (document.getElementById('scan-fast-ket')?.value || '').trim() ||
      `Scan NUSP ${scanJenis.toLowerCase()} otomatis`;
    const actor =
      data.profile.activeRole === 'SUPERVISOR'
        ? data.profile.supervisor
        : data.profile.operator;

    brg.stok_saat_ini = saldoSesudah;
    brg.updated_at = now;

    const trxId = DB.uid('trx');
    lastAutoTrxId = trxId;
    data.transaksi.unshift({
      id: trxId,
      barang_id: brg.id,
      sesi_opname_id: null,
      jenis_transaksi: scanJenis,
      jumlah: delta,
      saldo_sebelum: saldoSebelum,
      saldo_sesudah: saldoSesudah,
      no_dokumen: noDok,
      keterangan: ket,
      actor_name: actor,
      tanggal_transaksi: now
    });

    DB.saveData();
    DB.refreshAll();
    playBeep(false);

    const labelAksi = scanJenis === 'MASUK' ? '+1 Masuk' : '-1 Keluar';
    showScanFeedback(
      'success',
      `
      <div class="flex items-start justify-between gap-2">
        <div>
          <p class="font-bold">${DB.esc(brg.nama_barang)}</p>
          <p>Tercatat <strong>${labelAksi}</strong> • Saldo: ${saldoSebelum} → <strong>${saldoSesudah} ${DB.esc(brg.satuan)}</strong></p>
        </div>
        <button type="button" onclick="BarcodeMutasi.undoLastScan()" class="px-2.5 py-1 bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-900 font-semibold rounded shrink-0">
          Undo
        </button>
      </div>
      <p class="text-[11px] opacity-80">Siap memindai barang berikutnya dalam 2 detik...</p>
      `
    );
  }

  function onMutasiScan(decodedText) {
    if (!isScannerOpen || scanCooldown) return;
    scanCooldown = true;
    processScannedCode(decodedText);
    setTimeout(() => {
      scanCooldown = false;
    }, 2000);
  }

  function submitManualCode(event) {
    event.preventDefault();
    const input = document.getElementById('scan-manual-code');
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;
    processScannedCode(val);
    input.value = '';
    input.focus();
  }

  function undoLastScan() {
    if (!lastAutoTrxId) return;
    const data = DB.getData();
    const idx = data.transaksi.findIndex((t) => t.id === lastAutoTrxId);
    if (idx === -1) return;

    const trx = data.transaksi[idx];
    const brg = data.barang.find((b) => b.id === trx.barang_id);
    if (brg) {
      brg.stok_saat_ini = Number(brg.stok_saat_ini || 0) - Number(trx.jumlah || 0);
      brg.updated_at = new Date().toISOString();
    }
    data.transaksi.splice(idx, 1);
    lastAutoTrxId = null;

    DB.saveData();
    DB.refreshAll();
    showScanFeedback(
      'info',
      `<p><strong>Dibatalkan (Undo).</strong> Stok ${DB.esc(brg ? brg.nama_barang : 'barang')} dikembalikan ke <strong>${brg ? brg.stok_saat_ini : '-'}</strong>.</p>`
    );
    DB.toast('Scan terakhir berhasil dibatalkan (Undo).', 'info');
  }

  window.BarcodeMutasi = {
    openPrintModal,
    closePrintModal,
    onPrintSearch,
    togglePrintItem,
    setPrintQty,
    selectAllPrint,
    clearPrintSelection,
    executePrint,
    openScanner,
    closeScanner,
    setScanJenis,
    setScanMode,
    submitManualCode,
    undoLastScan
  };

  document.addEventListener('DOMContentLoaded', injectUI);
})();
