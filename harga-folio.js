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

  const BULAN_PANJANG = [
    'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
    'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
  ];

  const PIN_STORAGE_KEY = 'si_opname_supervisor_pin_v1';
  const PAGE_STYLE_ID = 'si-opname-page-size-style';

  let activeTab = 'BELI'; // 'BELI' | 'RIWAYAT' | 'KERTAS'
  let selectedBarangId = '';
  let beliSearch = '';
  let histSearch = '';
  let activePaperOverride = null; // 'FOLIO' | 'A4' | null

  // ==================== KONFIGURASI & UTILITAS ====================

  function getOfficialConfig() {
    const prof = DB.getData()?.profile || {};
    return { ...DEFAULT_OFFICIAL, ...(prof.baOfficial || {}) };
  }

  function getPaperSize() {
    const val = DB.getData()?.profile?.paperSize;
    return val === 'A4' ? 'A4' : 'FOLIO';
  }

  function getPricingMethod() {
    const val = DB.getData()?.profile?.metodeHarga;
    return val === 'TERAKHIR' ? 'TERAKHIR' : 'RATA_RATA';
  }

  function setPaperSize(nextSize) {
    const clean = nextSize === 'A4' ? 'A4' : 'FOLIO';
    const data = DB.getData();
    data.profile.paperSize = clean;
    DB.saveData();
    syncAllPaperDropdowns(clean);
    applyPrintPageRule(clean, 'portrait');
    renderSettingsCard();
    if (!document.getElementById('modal-harga-folio')?.classList.contains('hidden')) {
      renderModal();
    }
    DB.toast(`Ukuran kertas laporan diubah ke ${clean === 'FOLIO' ? 'F4 / Folio (215 × 330 mm)' : 'A4 (210 × 297 mm)'}.`, 'info');
  }

  function setPricingMethod(nextMethod) {
    const clean = nextMethod === 'TERAKHIR' ? 'TERAKHIR' : 'RATA_RATA';
    const data = DB.getData();
    data.profile.metodeHarga = clean;
    DB.saveData();
    renderSettingsCard();
    if (!document.getElementById('modal-harga-folio')?.classList.contains('hidden')) {
      renderModal();
    }
    DB.toast(
      `Metode harga beli otomatis: ${clean === 'RATA_RATA' ? 'Rata-Rata Tertimbang' : 'Harga Beli Terakhir'}.`,
      'info'
    );
  }

  function ensurePurchaseArray(data) {
    if (!Array.isArray(data.riwayat_pembelian)) {
      data.riwayat_pembelian = [];
    }
    return data.riwayat_pembelian;
  }

  function getActiveBarang() {
    return (DB.getData()?.barang || [])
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

  // ==================== KALKULASI RATA-RATA & FIFO ====================

  function calcNewUnitPrice(stokLama, hargaLama, qtyBeli, hargaBeli, method) {
    const sLama = Math.max(0, Number(stokLama || 0));
    const hLama = Math.max(0, Number(hargaLama || 0));
    const qBeli = Math.max(0, Number(qtyBeli || 0));
    const hBeli = Math.max(0, Number(hargaBeli || 0));

    if (method === 'TERAKHIR' || sLama <= 0) {
      return Math.round(hBeli);
    }
    const totalQty = sLama + qBeli;
    if (totalQty <= 0) return Math.round(hBeli);
    return Math.round((sLama * hLama + qBeli * hBeli) / totalQty);
  }

  function buildFifoComparison() {
    const active = getActiveBarang();
    const allPurchases = ensurePurchaseArray(DB.getData()).filter((p) => p.status !== 'DIBATALKAN');
    const byBarang = new Map();

    for (const p of allPurchases) {
      if (!byBarang.has(p.barang_id)) byBarang.set(p.barang_id, []);
      byBarang.get(p.barang_id).push(p);
    }

    let totalNilaiMaster = 0;
    let totalNilaiFifo = 0;
    const rows = [];

    for (const b of active) {
      const stok = Math.max(0, Number(b.stok_saat_ini || 0));
      const hargaMaster = Math.max(0, Number(b.harga_satuan || 0));
      const nilaiMaster = stok * hargaMaster;
      totalNilaiMaster += nilaiMaster;

      const lots = (byBarang.get(b.id) || [])
        .slice()
        .sort((a, c) => {
          const da = new Date(a.created_at || a.tanggal || 0).getTime();
          const dc = new Date(c.created_at || c.tanggal || 0).getTime();
          return dc - da; // terbaru dulu
        });

      // Di metode FIFO, stok akhir tersusun dari pembelian paling baru
      let remain = stok;
      let nilaiFifo = 0;
      const layers = [];
      for (const lot of lots) {
        if (remain <= 0) break;
        const take = Math.min(remain, Math.max(0, Number(lot.qty_masuk || 0)));
        if (take > 0) {
          const val = take * Math.max(0, Number(lot.harga_beli || 0));
          layers.push({
            sisa: take,
            harga: Number(lot.harga_beli || 0),
            nilai: val,
            label: `${formatTanggalPendek(lot.tanggal)}${lot.no_dokumen ? ` (${lot.no_dokumen})` : ''}`
          });
          nilaiFifo += val;
          remain -= take;
        }
      }
      if (remain > 0) {
        const val = remain * hargaMaster;
        layers.push({ sisa: remain, harga: hargaMaster, nilai: val, label: 'Saldo Awal' });
        nilaiFifo += val;
      }

      totalNilaiFifo += nilaiFifo;
      if (lots.length > 0) {
        rows.push({
          brg: b,
          stok,
          hargaMaster,
          nilaiMaster,
          nilaiFifo,
          selisih: nilaiFifo - nilaiMaster,
          lotCount: lots.length,
          layers
        });
      }
    }

    return {
      totalNilaiMaster,
      totalNilaiFifo,
      totalSelisih: totalNilaiFifo - totalNilaiMaster,
      trackedItems: rows.length,
      rows
    };
  }

  // ==================== KERTAS CETAK F4/FOLIO & A4 GLOBAL ====================

  function applyPrintPageRule(paper, orientation) {
    let styleEl = document.getElementById(PAGE_STYLE_ID);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = PAGE_STYLE_ID;
      document.head.appendChild(styleEl);
    }
    const isLand = orientation === 'landscape';
    const sizeCss =
      paper === 'FOLIO'
        ? isLand
          ? '330mm 215mm'
          : '215mm 330mm'
        : isLand
        ? 'A4 landscape'
        : 'A4 portrait';
    styleEl.textContent = `@page { size: ${sizeCss}; margin: 10mm 12mm; }`;
  }

  function makePaperSelectHtml(id) {
    const cur = getPaperSize();
    return `
      <label class="inline-flex items-center gap-1.5 text-xs text-slate-700 shrink-0">
        <span class="font-medium">Kertas:</span>
        <select id="${id}" onchange="HargaFolio.setPaperSize(this.value)" class="px-2 py-1 border border-slate-300 rounded-lg bg-white text-xs font-medium">
          <option value="FOLIO" ${cur === 'FOLIO' ? 'selected' : ''}>F4 / Folio (215×330)</option>
          <option value="A4" ${cur === 'A4' ? 'selected' : ''}>A4 (210×297)</option>
        </select>
      </label>
    `;
  }

  function syncAllPaperDropdowns(paper) {
    const ids = [
      'hf-paper-sel-global',
      'hf-paper-sel-ba',
      'hf-paper-sel-ks',
      'hf-paper-sel-rekap',
      'hf-paper-sel-alert',
      'tb-paper-size',
      'sbbk-paper-size',
      'an-paper-size'
    ];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.value !== paper) {
        el.value = paper;
      }
    }
  }

  function bindExistingPaperDropdowns() {
    for (const id of ['tb-paper-size', 'sbbk-paper-size', 'an-paper-size']) {
      const el = document.getElementById(id);
      if (!el || el.dataset.hfSynced === '1') continue;
      el.dataset.hfSynced = '1';
      el.value = getPaperSize();
      el.addEventListener('change', () => {
        const next = el.value === 'A4' ? 'A4' : 'FOLIO';
        const data = DB.getData();
        data.profile.paperSize = next;
        DB.saveData();
        syncAllPaperDropdowns(next);
        renderSettingsCard();
      });
    }
  }

  function injectPaperSelectorsIntoModals() {
    // 1. Modal BA & Lampiran 13 (#modal-ba-resmi)
    const baModal = document.getElementById('modal-ba-resmi');
    if (baModal && !document.getElementById('hf-paper-wrap-ba')) {
      const summary = document.getElementById('ba-preview-summary');
      if (summary && summary.parentElement) {
        const wrap = document.createElement('div');
        wrap.id = 'hf-paper-wrap-ba';
        wrap.className = 'flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-indigo-50/50 border border-indigo-200';
        wrap.innerHTML = `
          <span class="text-xs font-semibold text-indigo-900">Ukuran Kertas Excel & PDF (28.c + 18 Lampiran):</span>
          ${makePaperSelectHtml('hf-paper-sel-ba')}
        `;
        summary.parentElement.insertBefore(wrap, summary);
      }
    }

    // 2. Modal Kartu Stok / Buku 28.b (#modal-kartu-stok)
    const ksFooter = document.getElementById('ks-footer-info');
    if (ksFooter && !document.getElementById('hf-paper-wrap-ks')) {
      const wrap = document.createElement('span');
      wrap.id = 'hf-paper-wrap-ks';
      wrap.className = 'inline-flex items-center gap-2 ml-2';
      wrap.innerHTML = makePaperSelectHtml('hf-paper-sel-ks');
      ksFooter.insertAdjacentElement('afterend', wrap);
    }

    // 3. Modal Rekap 18 Kelompok (#modal-rekap-18)
    const rekapFooter = document.getElementById('rekap-footer-info');
    if (rekapFooter && !document.getElementById('hf-paper-wrap-rekap')) {
      const wrap = document.createElement('span');
      wrap.id = 'hf-paper-wrap-rekap';
      wrap.className = 'inline-flex items-center gap-2 ml-2';
      wrap.innerHTML = makePaperSelectHtml('hf-paper-sel-rekap');
      rekapFooter.insertAdjacentElement('afterend', wrap);
    }

    // 4. Modal Stok Menipis / Usulan (#modal-stok-menipis)
    const alertFooter = document.getElementById('alert-footer-info');
    if (alertFooter && !document.getElementById('hf-paper-wrap-alert')) {
      const wrap = document.createElement('span');
      wrap.id = 'hf-paper-wrap-alert';
      wrap.className = 'inline-flex items-center gap-2 ml-2';
      wrap.innerHTML = makePaperSelectHtml('hf-paper-sel-alert');
      alertFooter.insertAdjacentElement('afterend', wrap);
    }
  }

  // ==================== PATCH EXCELJS & PRINT MODUL LAMA ====================

  function patchExcelJsAndPrints() {
    // 1. Intersep addWorksheet sementara saat modul lama mengekspor Excel
    if (
      window.ExcelJS &&
      window.ExcelJS.Workbook &&
      window.ExcelJS.Workbook.prototype &&
      typeof window.ExcelJS.Workbook.prototype.addWorksheet === 'function' &&
      !window.ExcelJS.Workbook.prototype.addWorksheet._hfPatched
    ) {
      const origAddWs = window.ExcelJS.Workbook.prototype.addWorksheet;
      const wrappedAddWs = function (name, options) {
        if (activePaperOverride) {
          const nextOpts = options ? { ...options } : {};
          const nextSetup = nextOpts.pageSetup ? { ...nextOpts.pageSetup } : {};
          nextSetup.paperSize = activePaperOverride === 'A4' ? 9 : 14; // 14 = Folio/F4
          nextOpts.pageSetup = nextSetup;
          return origAddWs.call(this, name, nextOpts);
        }
        return origAddWs.call(this, name, options);
      };
      wrappedAddWs._hfPatched = true;
      window.ExcelJS.Workbook.prototype.addWorksheet = wrappedAddWs;
    }

    function wrapExcelExport(obj, methodName) {
      if (!obj || typeof obj[methodName] !== 'function' || obj[methodName]._hfWrapped) return;
      const orig = obj[methodName].bind(obj);
      const wrapped = function (...args) {
        activePaperOverride = getPaperSize();
        try {
          return orig(...args);
        } finally {
          // addWorksheet di ketiga modul dipanggil sinkron sebelum await writeBuffer()
          activePaperOverride = null;
        }
      };
      wrapped._hfWrapped = true;
      obj[methodName] = wrapped;
    }

    function wrapPrint(obj, methodName, orientation) {
      if (!obj || typeof obj[methodName] !== 'function' || obj[methodName]._hfWrapped) return;
      const orig = obj[methodName].bind(obj);
      const wrapped = function (...args) {
        applyPrintPageRule(getPaperSize(), orientation);
        return orig(...args);
      };
      wrapped._hfWrapped = true;
      obj[methodName] = wrapped;
    }

    // Wrap Laporan Resmi (28.c + 18 Lampiran 13)
    wrapExcelExport(window.LaporanResmi, 'downloadExcel');
    wrapPrint(window.LaporanResmi, 'printOfficial', 'portrait');

    // Wrap Kartu Stok / Buku Persediaan (28.b)
    wrapExcelExport(window.KartuStok, 'downloadExcel');
    wrapPrint(window.KartuStok, 'printReport', 'landscape');

    // Wrap Rekap 18 Kelompok & Usulan Pengadaan
    wrapExcelExport(window.RekapStok, 'downloadRekapExcel');
    wrapPrint(window.RekapStok, 'printRekap', 'portrait');
    wrapExcelExport(window.RekapStok, 'downloadUsulanExcel');
    wrapPrint(window.RekapStok, 'printUsulan', 'landscape');
  }

  // ==================== UI INJECTION UTAMA ====================

  function injectUI() {
    // 1. Tombol Beli / Harga Rata-Rata di toolbar Master Barang
    if (!document.getElementById('btn-barang-harga-folio')) {
      const addBtn =
        document.querySelector('#page-barang button[onclick*="openBarangModal"]') ||
        Array.from(document.querySelectorAll('#page-barang button')).find((b) =>
          /tambah barang/i.test(b.textContent || '')
        );

      const btn = document.createElement('button');
      btn.id = 'btn-barang-harga-folio';
      btn.type = 'button';
      btn.onclick = () => window.HargaFolio.openModal('BELI');
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="calculator" class="w-4 h-4"></i> Harga / Beli';

      if (addBtn && addBtn.parentElement) {
        addBtn.parentElement.classList.add('flex-wrap');
        addBtn.parentElement.insertBefore(btn, addBtn);
      }
    }

    // 2. Tombol di halaman Mutasi Stok
    if (!document.getElementById('btn-mutasi-harga-folio')) {
      const mutasiBar = document.getElementById('mutasi-barcode-bar');
      const formMutasi = document.getElementById('form-mutasi');
      const actionsWrap = mutasiBar?.querySelector('div.flex.flex-wrap');

      const btn = document.createElement('button');
      btn.id = 'btn-mutasi-harga-folio';
      btn.type = 'button';
      btn.onclick = () => window.HargaFolio.openModal('BELI');
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg';
      btn.innerHTML = '<i data-lucide="calculator" class="w-4 h-4"></i> Beli (Rata-Rata)';

      if (actionsWrap) {
        actionsWrap.appendChild(btn);
      } else if (formMutasi && formMutasi.parentElement) {
        const bar = document.createElement('div');
        bar.className = 'mb-3 flex flex-wrap justify-end gap-2';
        bar.appendChild(btn);
        formMutasi.parentElement.insertBefore(bar, formMutasi);
      }
    }

    // 3. Kartu Kertas F4/A4 & Metode Harga di Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('card-harga-folio')) {
      const card = document.createElement('div');
      card.id = 'card-harga-folio';
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3';
      const anchor =
        document.getElementById('card-kontrol-audit-nusp') ||
        document.getElementById('card-tutup-buku') ||
        document.getElementById('cloud-settings-card');
      if (anchor) anchor.insertAdjacentElement('afterend', card);
      else pagePengaturan.appendChild(card);
    }

    // 4. Modal Utama Pembelian Harga Rata-Rata, FIFO & Kertas F4/Folio
    if (!document.getElementById('modal-harga-folio')) {
      const modal = document.createElement('div');
      modal.id = 'modal-harga-folio';
      modal.className =
        'no-print hidden fixed inset-0 z-[64] bg-slate-900/80 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden">
          <div class="p-3.5 md:p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900 flex items-center gap-2">
                <i data-lucide="calculator" class="w-5 h-5 text-emerald-700"></i>
                Harga Beli Rata-Rata, Lapisan FIFO & Kertas F4/Folio
              </h3>
              <p class="text-xs text-slate-500">Catat pembelian dengan harga berbeda secara akurat dan seragamkan ukuran kertas cetak seluruh laporan.</p>
            </div>
            <button type="button" onclick="HargaFolio.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="px-3.5 md:px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div class="flex flex-wrap gap-1.5">
              <button id="hf-tab-BELI" type="button" onclick="HargaFolio.setTab('BELI')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Catat Pembelian
              </button>
              <button id="hf-tab-RIWAYAT" type="button" onclick="HargaFolio.setTab('RIWAYAT')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Riwayat & FIFO
              </button>
              <button id="hf-tab-KERTAS" type="button" onclick="HargaFolio.setTab('KERTAS')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Kertas F4/A4 & Valuasi
              </button>
            </div>
            ${makePaperSelectHtml('hf-paper-sel-global')}
          </div>

          <div id="hf-modal-body" class="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 min-h-[290px]"></div>
          <div id="hf-modal-footer" class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    injectPaperSelectorsIntoModals();
    bindExistingPaperDropdowns();
    renderSettingsCard();
    if (window.lucide) lucide.createIcons();
  }

  function renderSettingsCard() {
    const card = document.getElementById('card-harga-folio');
    if (!card) return;
    const paper = getPaperSize();
    const method = getPricingMethod();
    const batchCount = ensurePurchaseArray(DB.getData()).filter((p) => p.status !== 'DIBATALKAN').length;

    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="font-semibold text-slate-900 flex items-center gap-2">
            <i data-lucide="calculator" class="w-4 h-4 text-emerald-700"></i>
            Ukuran Kertas Laporan & Metode Harga Beli
          </h3>
          <p class="text-xs text-slate-500 mt-0.5">
            Kertas aktif: <strong>${paper === 'FOLIO' ? 'F4 / Folio (215 × 330 mm)' : 'A4 (210 × 297 mm)'}</strong> •
            Metode harga: <strong>${method === 'RATA_RATA' ? 'Rata-Rata Tertimbang' : 'Harga Beli Terakhir'}</strong> •
            Batch pembelian: <strong>${batchCount}</strong> transaksi.
          </p>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">${paper === 'FOLIO' ? 'F4 / Folio' : 'A4'}</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
          <div>
            <p class="font-semibold text-slate-800">Ukuran Kertas Cetak & Excel</p>
            <p class="text-[11px] text-slate-500">Berlaku serentak untuk BA 28.c, Lampiran 13, Buku 28.b, Rekap, SBBK, Tutup Buku & Audit.</p>
          </div>
          <select onchange="HargaFolio.setPaperSize(this.value)" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold shrink-0">
            <option value="FOLIO" ${paper === 'FOLIO' ? 'selected' : ''}>F4 / Folio</option>
            <option value="A4" ${paper === 'A4' ? 'selected' : ''}>A4</option>
          </select>
        </div>

        <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
          <div>
            <p class="font-semibold text-slate-800">Metode Hitung Harga Satuan</p>
            <p class="text-[11px] text-slate-500">Dipakai saat mencatat pembelian baru dengan harga berubah.</p>
          </div>
          <select onchange="HargaFolio.setPricingMethod(this.value)" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold shrink-0">
            <option value="RATA_RATA" ${method === 'RATA_RATA' ? 'selected' : ''}>Rata-Rata</option>
            <option value="TERAKHIR" ${method === 'TERAKHIR' ? 'selected' : ''}>Terakhir</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <button type="button" onclick="HargaFolio.openModal('BELI')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg">
          <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i> Catat Pembelian Baru
        </button>
        <button type="button" onclick="HargaFolio.openModal('KERTAS')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg">
          <i data-lucide="scale" class="w-3.5 h-3.5"></i> Bandingkan Rata-Rata vs FIFO
        </button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }

  // ==================== MODAL RENDER ====================

  function openModal(tab = 'BELI', barangId = '') {
    injectUI();
    activeTab = tab === 'RIWAYAT' || tab === 'KERTAS' ? tab : 'BELI';
    if (barangId) selectedBarangId = barangId;
    syncAllPaperDropdowns(getPaperSize());
    renderModal();
    document.getElementById('modal-harga-folio')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeModal() {
    document.getElementById('modal-harga-folio')?.classList.add('hidden');
  }

  function setTab(tab) {
    activeTab = tab === 'RIWAYAT' || tab === 'KERTAS' ? tab : 'BELI';
    renderModal();
  }

  function renderModal() {
    const body = document.getElementById('hf-modal-body');
    const footer = document.getElementById('hf-modal-footer');
    if (!body || !footer) return;

    const batchCount = ensurePurchaseArray(DB.getData()).length;
    const activeCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-700 text-white transition';
    const idleCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';

    const tBeli = document.getElementById('hf-tab-BELI');
    const tHist = document.getElementById('hf-tab-RIWAYAT');
    const tKertas = document.getElementById('hf-tab-KERTAS');
    if (tBeli) tBeli.className = activeTab === 'BELI' ? activeCls : idleCls;
    if (tHist) {
      tHist.textContent = `Riwayat & FIFO (${batchCount})`;
      tHist.className = activeTab === 'RIWAYAT' ? activeCls : idleCls;
    }
    if (tKertas) tKertas.className = activeTab === 'KERTAS' ? activeCls : idleCls;

    if (activeTab === 'BELI') renderBeliTab(body, footer);
    else if (activeTab === 'RIWAYAT') renderRiwayatTab(body, footer);
    else renderKertasTab(body, footer);

    if (window.lucide) lucide.createIcons();
  }

  // -------------------- TAB 1: CATAT PEMBELIAN (RATA-RATA) --------------------

  function onBeliSearch(val) {
    beliSearch = val || '';
    const sel = document.getElementById('hf-barang-select');
    if (!sel) return;
    const q = beliSearch.trim().toLowerCase();
    const filtered = getActiveBarang().filter((b) => {
      if (!q) return true;
      return [b.nama_barang, b.kode_sku, b.kategori].join(' ').toLowerCase().includes(q);
    });
    if (filtered.length === 0) {
      sel.innerHTML = '<option value="">— Tidak ada barang cocok —</option>';
      return;
    }
    if (!selectedBarangId || !filtered.some((b) => b.id === selectedBarangId)) {
      selectedBarangId = filtered[0].id;
    }
    sel.innerHTML = filtered
      .map(
        (b) =>
          `<option value="${DB.esc(b.id)}" ${b.id === selectedBarangId ? 'selected' : ''}>${DB.esc(b.nama_barang)} — Stok: ${Number(b.stok_saat_ini || 0)} ${DB.esc(b.satuan || '')} @ ${DB.formatRupiah(b.harga_satuan || 0)}</option>`
      )
      .join('');
    updateBeliPreview();
  }

  function onSelectBeliBarang(id) {
    selectedBarangId = id;
    const brg = getActiveBarang().find((b) => b.id === id);
    const hInp = document.getElementById('hf-harga-beli');
    if (brg && hInp) {
      hInp.value = String(Number(brg.harga_satuan || 0));
    }
    updateBeliPreview();
  }

  function renderBeliTab(body, footer) {
    const items = getActiveBarang();
    if (items.length === 0) {
      body.innerHTML = '<div class="py-12 text-center text-sm text-slate-500">Belum ada barang aktif di Master Barang.</div>';
      footer.innerHTML = `<button type="button" onclick="HargaFolio.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700">Tutup</button>`;
      return;
    }

    if (!selectedBarangId || !items.some((b) => b.id === selectedBarangId)) {
      selectedBarangId = items[0].id;
    }
    const selBrg = items.find((b) => b.id === selectedBarangId) || items[0];
    const method = getPricingMethod();
    const q = beliSearch.trim().toLowerCase();
    const listFiltered = items.filter((b) =>
      !q ? true : [b.nama_barang, b.kode_sku, b.kategori].join(' ').toLowerCase().includes(q)
    );

    body.innerHTML = `
      <form id="hf-form-beli" onsubmit="HargaFolio.submitPurchase(event)" class="space-y-3 text-xs">
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Cari Barang</label>
            <input type="text" value="${DB.esc(beliSearch)}" oninput="HargaFolio.onBeliSearch(this.value)" placeholder="Ketik nama / NUSP..." class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
          </div>
          <div class="md:col-span-2">
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Pilih Barang</label>
            <select id="hf-barang-select" onchange="HargaFolio.onSelectBeliBarang(this.value)" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-medium">
              ${listFiltered
                .map(
                  (b) =>
                    `<option value="${DB.esc(b.id)}" ${b.id === selBrg.id ? 'selected' : ''}>${DB.esc(b.nama_barang)} — Stok: ${Number(b.stok_saat_ini || 0)} ${DB.esc(b.satuan || '')} @ ${DB.formatRupiah(b.harga_satuan || 0)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Tanggal Pembelian</label>
            <input id="hf-tanggal" type="date" value="${toLocalDateStr(new Date())}" required class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Jumlah Beli (Masuk)</label>
            <input id="hf-qty-beli" type="number" min="1" step="1" value="1" required oninput="HargaFolio.updateBeliPreview()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-bold text-right" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Harga Beli Satuan (Rp)</label>
            <input id="hf-harga-beli" type="number" min="0" step="1" value="${Number(selBrg.harga_satuan || 0)}" required oninput="HargaFolio.updateBeliPreview()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-bold text-right" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Metode Harga Baru</label>
            <select id="hf-method" onchange="HargaFolio.updateBeliPreview()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-medium">
              <option value="RATA_RATA" ${method === 'RATA_RATA' ? 'selected' : ''}>Rata-Rata Tertimbang</option>
              <option value="TERAKHIR" ${method === 'TERAKHIR' ? 'selected' : ''}>Harga Beli Terakhir</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">No. Nota / Kwitansi / SPK</label>
            <input id="hf-no-dok" type="text" placeholder="Mis. KWIT/012/2026 atau NOTA-TOKO" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-mono" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600 mb-0.5">Penyedia / Toko (opsional)</label>
            <input id="hf-penyedia" type="text" placeholder="Mis. Toko ATK Makmur Salatiga" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
          </div>
        </div>

        <div id="hf-calc-preview" class="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2"></div>
      </form>
    `;

    footer.innerHTML = `
      <span class="text-xs text-slate-500">Menambah stok di Kartu Stok (28.b) sekaligus memperbarui harga satuan Master Barang.</span>
      <div class="flex flex-wrap justify-end gap-2">
        <button type="button" onclick="HargaFolio.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">Batal</button>
        <button type="submit" form="hf-form-beli" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">
          <i data-lucide="save" class="w-4 h-4"></i> Simpan Pembelian & Perbarui Harga
        </button>
      </div>
    `;

    updateBeliPreview();
  }

  function updateBeliPreview() {
    const box = document.getElementById('hf-calc-preview');
    if (!box) return;
    const brg = getActiveBarang().find((b) => b.id === selectedBarangId);
    if (!brg) {
      box.innerHTML = '<p class="text-xs text-slate-500">Pilih barang terlebih dahulu.</p>';
      return;
    }

    const stokLama = Math.max(0, Number(brg.stok_saat_ini || 0));
    const hargaLama = Math.max(0, Number(brg.harga_satuan || 0));
    const qtyBeli = Math.max(1, Math.floor(Number(document.getElementById('hf-qty-beli')?.value || 0)));
    const hargaBeli = Math.max(0, Number(document.getElementById('hf-harga-beli')?.value || 0));
    const method = document.getElementById('hf-method')?.value || getPricingMethod();

    const nilaiLama = stokLama * hargaLama;
    const nilaiBeli = qtyBeli * hargaBeli;
    const stokBaru = stokLama + qtyBeli;
    const hargaBaru = calcNewUnitPrice(stokLama, hargaLama, qtyBeli, hargaBeli, method);
    const nilaiBaruMaster = stokBaru * hargaBaru;

    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};
    const freezeWarn = frozenMap[brg.id]
      ? `<div class="p-2 rounded bg-red-100 border border-red-200 text-red-800 font-semibold">Barang ini sedang terkunci (Freeze Opname ${DB.esc(frozenMap[brg.id].kode_sesi)}). Transaksi belum bisa disimpan.</div>`
      : '';

    const rumusHtml =
      method === 'RATA_RATA'
        ? `<p class="text-[11px] text-emerald-900">
            Rumus Rata-Rata Tertimbang:
            <code>(${stokLama} × ${DB.formatRupiah(hargaLama)} + ${qtyBeli} × ${DB.formatRupiah(hargaBeli)}) ÷ ${stokBaru}</code>
            = <strong>${DB.formatRupiah(hargaBaru)}</strong> / ${DB.esc(brg.satuan || 'unit')}
          </p>`
        : `<p class="text-[11px] text-emerald-900">
            Metode Harga Beli Terakhir: harga satuan Master langsung diperbarui dari <strong>${DB.formatRupiah(hargaLama)}</strong> ke <strong>${DB.formatRupiah(hargaBaru)}</strong>.
          </p>`;

    box.innerHTML = `
      ${freezeWarn}
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
        <div class="p-2 rounded-lg bg-white border border-emerald-200">
          <div class="text-[10px] text-slate-500">Stok Lama → Baru</div>
          <div class="font-bold text-slate-900">${stokLama} → <span class="text-emerald-700">${stokBaru} ${DB.esc(brg.satuan || '')}</span></div>
        </div>
        <div class="p-2 rounded-lg bg-white border border-emerald-200">
          <div class="text-[10px] text-slate-500">Nilai Pembelian Ini</div>
          <div class="font-bold text-slate-900">${DB.formatRupiah(nilaiBeli)}</div>
        </div>
        <div class="p-2 rounded-lg bg-white border border-emerald-200">
          <div class="text-[10px] text-slate-500">Harga Satuan Lama → Baru</div>
          <div class="font-bold text-slate-900">${DB.formatRupiah(hargaLama)} → <span class="text-indigo-700">${DB.formatRupiah(hargaBaru)}</span></div>
        </div>
        <div class="p-2 rounded-lg bg-white border border-emerald-200">
          <div class="text-[10px] text-slate-500">Total Nilai Akhir</div>
          <div class="font-bold text-emerald-800">${DB.formatRupiah(nilaiBaruMaster)}</div>
          <div class="text-[9px] text-slate-400">Lama: ${DB.formatRupiah(nilaiLama)}</div>
        </div>
      </div>
      ${rumusHtml}
    `;
  }

  function submitPurchase(event) {
    event.preventDefault();
    const data = DB.getData();
    const brg = (data.barang || []).find((b) => b.id === selectedBarangId && b.is_active !== false);
    if (!brg) {
      DB.toast('Pilih barang terlebih dahulu.', 'warning');
      return;
    }

    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};
    if (frozenMap[brg.id]) {
      DB.toast(`Diblokir (Freeze Stock): ${brg.nama_barang} sedang dikunci sesi opname.`, 'error');
      return;
    }

    const tglStr = (document.getElementById('hf-tanggal')?.value || '').trim() || toLocalDateStr(new Date());
    const qtyBeli = Math.floor(Number(document.getElementById('hf-qty-beli')?.value || 0));
    const hargaBeli = Math.max(0, Math.round(Number(document.getElementById('hf-harga-beli')?.value || 0)));
    const method = document.getElementById('hf-method')?.value === 'TERAKHIR' ? 'TERAKHIR' : 'RATA_RATA';
    const noDok = (document.getElementById('hf-no-dok')?.value || '').trim() || `BELI-${tglStr.replace(/-/g, '')}`;
    const penyedia = (document.getElementById('hf-penyedia')?.value || '').trim();

    if (qtyBeli < 1) {
      DB.toast('Jumlah beli harus minimal 1.', 'warning');
      return;
    }

    const stokLama = Math.max(0, Number(brg.stok_saat_ini || 0));
    const hargaLama = Math.max(0, Number(brg.harga_satuan || 0));
    const stokBaru = stokLama + qtyBeli;
    const hargaBaru = calcNewUnitPrice(stokLama, hargaLama, qtyBeli, hargaBeli, method);

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const txIso = /^\d{4}-\d{2}-\d{2}$/.test(tglStr)
      ? new Date(`${tglStr}T${hh}:${mm}:${ss}`).toISOString()
      : now.toISOString();
    const actor = getActorName();

    const trxId = DB.uid('trx');
    const batchId = DB.uid('beli');

    brg.stok_saat_ini = stokBaru;
    brg.harga_satuan = hargaBaru;
    brg.updated_at = now.toISOString();

    const ketParts = [`Pembelian @ ${DB.formatRupiah(hargaBeli)}`];
    if (penyedia) ketParts.push(`dari ${penyedia}`);
    ketParts.push(
      `(${method === 'RATA_RATA' ? 'Rata-rata' : 'Terakhir'}: ${DB.formatRupiah(hargaLama)} → ${DB.formatRupiah(hargaBaru)})`
    );

    data.transaksi.unshift({
      id: trxId,
      barang_id: brg.id,
      sesi_opname_id: null,
      jenis_transaksi: 'MASUK',
      jumlah: qtyBeli,
      saldo_sebelum: stokLama,
      saldo_sesudah: stokBaru,
      harga_beli_satuan: hargaBeli,
      no_dokumen: noDok,
      keterangan: ketParts.join(' '),
      actor_name: actor,
      tanggal_transaksi: txIso
    });

    ensurePurchaseArray(data).unshift({
      id: batchId,
      barang_id: brg.id,
      kode_sku: brg.kode_sku || '',
      nama_barang: brg.nama_barang || '',
      satuan: brg.satuan || 'Buah',
      tanggal: tglStr,
      created_at: now.toISOString(),
      no_dokumen: noDok,
      penyedia: penyedia || '-',
      qty_masuk: qtyBeli,
      harga_beli: hargaBeli,
      total_beli: qtyBeli * hargaBeli,
      stok_sebelum: stokLama,
      harga_sebelum: hargaLama,
      harga_baru: hargaBaru,
      metode: method,
      trx_id: trxId,
      actor_name: actor,
      status: 'AKTIF'
    });

    DB.saveData();
    DB.refreshAll();
    renderModal();
    DB.toast(
      `Pembelian "${brg.nama_barang}" tersimpan (+${qtyBeli} @ ${DB.formatRupiah(hargaBeli)}). Harga baru: ${DB.formatRupiah(hargaBaru)}.`
    );
  }

  // -------------------- TAB 2: RIWAYAT PEMBELIAN & FIFO --------------------

  function onHistSearch(val) {
    histSearch = val || '';
    renderModal();
  }

  function renderRiwayatTab(body, footer) {
    const all = ensurePurchaseArray(DB.getData());
    const q = histSearch.trim().toLowerCase();
    const filtered = all.filter((p) => {
      if (!q) return true;
      return [p.nama_barang, p.kode_sku, p.no_dokumen, p.penyedia, p.actor_name]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    const totalBelanja = filtered
      .filter((p) => p.status !== 'DIBATALKAN')
      .reduce((s, p) => s + Number(p.total_beli || 0), 0);

    const rowsHtml =
      filtered.length === 0
        ? '<tr><td colspan="7" class="border border-slate-200 px-3 py-8 text-center text-slate-400 italic">Belum ada riwayat pembelian harga berlapis. Gunakan tab <strong>Catat Pembelian</strong> untuk mulai mencatat harga beli baru.</td></tr>'
        : filtered
            .map((p) => {
              const isCancel = p.status === 'DIBATALKAN';
              const strike = isCancel ? 'line-through text-slate-400' : '';
              return `
                <tr class="${isCancel ? 'bg-slate-50' : 'hover:bg-slate-50'}">
                  <td class="border border-slate-200 px-2 py-1.5 whitespace-nowrap ${strike}">
                    <div class="font-medium">${DB.esc(formatTanggalPendek(p.tanggal))}</div>
                    <div class="font-mono text-[10px] text-slate-500">${DB.esc(p.no_dokumen)}</div>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 ${strike}">
                    <div class="font-semibold text-slate-900 ${isCancel ? 'text-slate-400' : ''}">${DB.esc(p.nama_barang)}</div>
                    <div class="text-[10px] text-slate-500">${DB.esc(p.penyedia || '-')}</div>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap ${strike}">+${Number(p.qty_masuk).toLocaleString('id-ID')} ${DB.esc(p.satuan)}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap ${strike}">${DB.formatRupiah(p.harga_beli)}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap font-semibold ${strike}">${DB.formatRupiah(p.total_beli)}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-[11px] whitespace-nowrap ${strike}">
                    ${DB.formatRupiah(p.harga_sebelum)} → <strong>${DB.formatRupiah(p.harga_baru)}</strong>
                    <div class="text-[9px] text-slate-400">${p.metode === 'TERAKHIR' ? 'Harga Terakhir' : 'Rata-Rata'}</div>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 text-center whitespace-nowrap">
                    ${
                      isCancel
                        ? '<span class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px] font-bold">BATAL</span>'
                        : `<button type="button" onclick="HargaFolio.requestCancelPurchase('${DB.esc(p.id)}')" class="px-2 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[10px] font-semibold">Batal</button>`
                    }
                  </td>
                </tr>
              `;
            })
            .join('');

    body.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div class="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
          Total Belanja Aktif (filter): <strong>${DB.formatRupiah(totalBelanja)}</strong>
        </div>
        <input type="text" value="${DB.esc(histSearch)}" oninput="HargaFolio.onHistSearch(this.value)" placeholder="Cari barang / no. nota / toko..." class="px-3 py-1.5 border border-slate-300 rounded-lg bg-white sm:w-60" />
      </div>

      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[740px]">
          <thead class="bg-slate-100 text-slate-700">
            <tr>
              <th class="border border-slate-200 px-2 py-2 text-left w-28">Tgl / No. Bukti</th>
              <th class="border border-slate-200 px-2 py-2 text-left">Barang & Penyedia</th>
              <th class="border border-slate-200 px-2 py-2 w-20 text-right">Qty</th>
              <th class="border border-slate-200 px-2 py-2 w-24 text-right">Harga Beli</th>
              <th class="border border-slate-200 px-2 py-2 w-28 text-right">Total Beli</th>
              <th class="border border-slate-200 px-2 py-2 w-36 text-left">Perubahan Harga</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    footer.innerHTML = `
      <span class="text-xs text-slate-500">Menampilkan ${filtered.length} dari ${all.length} catatan pembelian.</span>
      <div class="flex flex-wrap justify-end gap-2">
        <button type="button" onclick="HargaFolio.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">Tutup</button>
        <button type="button" onclick="HargaFolio.printPurchaseHistory()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
          <i data-lucide="printer" class="w-4 h-4"></i> Cetak / PDF
        </button>
        <button type="button" onclick="HargaFolio.downloadPurchaseExcel()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
          <i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Excel (.xlsx)
        </button>
      </div>
    `;
  }

  function requestCancelPurchase(batchId) {
    const data = DB.getData();
    const batch = ensurePurchaseArray(data).find((p) => p.id === batchId);
    if (!batch || batch.status === 'DIBATALKAN') return;

    verifyWithPinIfEnabled(
      'Batalkan Pembelian',
      `Masukkan PIN Supervisor untuk membatalkan ${batch.no_dokumen}.`,
      () => {
        if (!confirm(`Batalkan pembelian ${batch.nama_barang} (+${batch.qty_masuk} @ ${DB.formatRupiah(batch.harga_beli)})? Stok akan dikurangi kembali dan harga satuan dipulihkan jika ini pembelian terakhir barang tersebut.`)) {
          return;
        }
        executeCancelPurchase(batchId);
      }
    );
  }

  function executeCancelPurchase(batchId) {
    const data = DB.getData();
    const all = ensurePurchaseArray(data);
    const batch = all.find((p) => p.id === batchId);
    if (!batch || batch.status === 'DIBATALKAN') return;

    const brg = (data.barang || []).find((b) => b.id === batch.barang_id);
    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};
    if (brg && frozenMap[brg.id]) {
      DB.toast(`Tidak bisa dibatalkan: ${brg.nama_barang} sedang terkunci (Freeze Opname).`, 'error');
      return;
    }

    if (brg) {
      if (Number(brg.stok_saat_ini || 0) < Number(batch.qty_masuk || 0)) {
        DB.toast(`Tidak bisa dibatalkan: stok saat ini (${brg.stok_saat_ini}) lebih kecil dari jumlah beli (${batch.qty_masuk}).`, 'error');
        return;
      }

      const activeForItem = all
        .filter((p) => p.barang_id === batch.barang_id && p.status !== 'DIBATALKAN')
        .sort((a, b) => new Date(b.created_at || b.tanggal || 0) - new Date(a.created_at || a.tanggal || 0));
      const isLatest = activeForItem.length > 0 && activeForItem[0].id === batch.id;

      brg.stok_saat_ini = Number(brg.stok_saat_ini || 0) - Number(batch.qty_masuk || 0);
      if (isLatest) {
        brg.harga_satuan = Number(batch.harga_sebelum || 0);
      }
      brg.updated_at = new Date().toISOString();
    }

    if (batch.trx_id) {
      data.transaksi = (data.transaksi || []).filter((t) => t.id !== batch.trx_id);
    }

    batch.status = 'DIBATALKAN';
    batch.cancelled_at = new Date().toISOString();
    batch.cancelled_by = getActorName();

    DB.saveData();
    DB.refreshAll();
    renderModal();
    DB.toast(`Pembelian ${batch.no_dokumen} dibatalkan dan stok dikembalikan.`);
  }

  // -------------------- TAB 3: KERTAS F4/A4 & PERBANDINGAN FIFO --------------------

  function renderKertasTab(body, footer) {
    const paper = getPaperSize();
    const method = getPricingMethod();
    const cmp = buildFifoComparison();

    const rowsHtml =
      cmp.rows.length === 0
        ? '<tr><td colspan="6" class="border border-slate-200 px-3 py-6 text-center text-slate-400 italic">Belum ada barang dengan riwayat batch pembelian. Setelah mencatat pembelian baru di tab <strong>Catat Pembelian</strong>, simulasi perbandingan Rata-Rata vs FIFO akan tampil di sini.</td></tr>'
        : cmp.rows
            .map((r) => {
              const layersText = r.layers
                .map((l) => `${l.sisa} × ${DB.formatRupiah(l.harga)} (${l.label})`)
                .join(' + ');
              return `
                <tr class="hover:bg-slate-50">
                  <td class="border border-slate-200 px-2.5 py-1.5">
                    <div class="font-semibold text-slate-900">${DB.esc(r.brg.nama_barang)}</div>
                    <div class="text-[10px] text-slate-500">Lapisan FIFO: ${DB.esc(layersText)}</div>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right font-semibold">${r.stok.toLocaleString('id-ID')}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap">${DB.formatRupiah(r.hargaMaster)}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap">${DB.formatRupiah(r.nilaiMaster)}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap font-semibold text-indigo-700">${DB.formatRupiah(r.nilaiFifo)}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap font-bold ${r.selisih === 0 ? 'text-slate-400' : r.selisih > 0 ? 'text-emerald-700' : 'text-red-600'}">${r.selisih === 0 ? '-' : (r.selisih > 0 ? '+' : '') + DB.formatRupiah(r.selisih)}</td>
                </tr>
              `;
            })
            .join('');

    body.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
          <p class="font-bold text-slate-900">Pengaturan Ukuran Kertas Seragam</p>
          <p class="text-[11px] text-slate-600">
            Template asli <code>BA STOCK OPNAME 2026.xlsx</code> menggunakan <strong>Folio / F4 (paperSize 14)</strong>. Pilihan di bawah otomatis berlaku saat unduh Excel maupun cetak PDF di seluruh modul (BA 28.c, Lampiran 13, Buku 28.b, Rekap 18, Usulan, Tutup Buku, SBBK, Audit, dan Pembelian).
          </p>
          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" onclick="HargaFolio.setPaperSize('FOLIO')" class="px-3.5 py-2 rounded-lg font-semibold ${paper === 'FOLIO' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
              F4 / Folio (215 × 330 mm)
            </button>
            <button type="button" onclick="HargaFolio.setPaperSize('A4')" class="px-3.5 py-2 rounded-lg font-semibold ${paper === 'A4' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
              A4 (210 × 297 mm)
            </button>
          </div>
        </div>

        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
          <p class="font-bold text-slate-900">Metode Default Penilaian Harga Beli</p>
          <p class="text-[11px] text-slate-600">
            <strong>Rata-Rata Tertimbang</strong> membagi total nilai stok lama + pembelian baru dengan total unit. <strong>Harga Beli Terakhir</strong> langsung memakai harga nota terbaru.
          </p>
          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" onclick="HargaFolio.setPricingMethod('RATA_RATA')" class="px-3.5 py-2 rounded-lg font-semibold ${method === 'RATA_RATA' ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
              Rata-Rata Tertimbang
            </button>
            <button type="button" onclick="HargaFolio.setPricingMethod('TERAKHIR')" class="px-3.5 py-2 rounded-lg font-semibold ${method === 'TERAKHIR' ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
              Harga Beli Terakhir
            </button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div class="p-3 rounded-lg border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500">Total Nilai Persediaan (Master / Rata-Rata)</p>
          <p class="text-base font-bold text-slate-900">${DB.formatRupiah(cmp.totalNilaiMaster)}</p>
        </div>
        <div class="p-3 rounded-lg border border-indigo-200 bg-indigo-50/50">
          <p class="text-[11px] text-indigo-800">Simulasi Nilai Akhir FIFO</p>
          <p class="text-base font-bold text-indigo-900">${DB.formatRupiah(cmp.totalNilaiFifo)}</p>
        </div>
        <div class="p-3 rounded-lg border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500">Selisih (FIFO − Master)</p>
          <p class="text-base font-bold ${cmp.totalSelisih === 0 ? 'text-slate-600' : cmp.totalSelisih > 0 ? 'text-emerald-700' : 'text-red-600'}">${cmp.totalSelisih === 0 ? 'Rp 0' : (cmp.totalSelisih > 0 ? '+' : '') + DB.formatRupiah(cmp.totalSelisih)}</p>
        </div>
      </div>

      <div class="space-y-1.5">
        <p class="text-xs font-semibold text-slate-700">Rincian Barang yang Sudah Memiliki Catatan Batch Pembelian (${cmp.trackedItems} item):</p>
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-xs border-collapse min-w-[680px]">
            <thead class="bg-slate-100 text-slate-700">
              <tr>
                <th class="border border-slate-200 px-2.5 py-2 text-left">Barang & Lapisan FIFO</th>
                <th class="border border-slate-200 px-2 py-2 w-16 text-right">Stok</th>
                <th class="border border-slate-200 px-2 py-2 w-24 text-right">Harga Master</th>
                <th class="border border-slate-200 px-2 py-2 w-28 text-right">Nilai Master</th>
                <th class="border border-slate-200 px-2 py-2 w-28 text-right">Nilai FIFO</th>
                <th class="border border-slate-200 px-2 py-2 w-24 text-right">Selisih</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;

    footer.innerHTML = `
      <span class="text-xs text-slate-500">Kertas aktif saat ini: <strong>${paper === 'FOLIO' ? 'F4 / Folio' : 'A4'}</strong> (otomatis terpasang di semua laporan).</span>
      <button type="button" onclick="HargaFolio.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">Tutup</button>
    `;
  }

  // ==================== EKSPOR EXCEL & CETAK RIWAYAT PEMBELIAN ====================

  async function downloadPurchaseExcel() {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library ExcelJS belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const list = ensurePurchaseArray(DB.getData()).filter((p) => p.status !== 'DIBATALKAN');
    if (list.length === 0) {
      DB.toast('Belum ada riwayat pembelian aktif untuk diekspor.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const paper = getPaperSize();
    const paperSize = paper === 'A4' ? 9 : 14;
    const tglUpper = formatTanggalUpper(new Date());
    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';

    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    const ws = wb.addWorksheet('Riwayat Pembelian', {
      pageSetup: {
        paperSize,
        orientation: 'landscape',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        margins: { left: 0.4, right: 0.4, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.2 }
      }
    });

    ws.columns = [
      { width: 5 },  // A: No
      { width: 12 }, // B: Tanggal
      { width: 18 }, // C: No Bukti
      { width: 22 }, // D: Kode NUSP
      { width: 30 }, // E: Nama Barang
      { width: 22 }, // F: Penyedia
      { width: 10 }, // G: Qty
      { width: 14 }, // H: Harga Beli
      { width: 16 }, // I: Total Beli
      { width: 14 }  // J: Harga Baru
    ];

    const logoId = wb.addImage({ base64: LOGO_SALATIGA_B64, extension: 'png' });
    ws.addImage(logoId, { tl: { col: 0.15, row: 0.0 }, ext: { width: 84, height: 120 } });

    const kopLines = [
      { row: 1, text: cfg.pemda, font: { name: 'Arial', size: 13 }, height: 20 },
      { row: 2, text: cfg.instansiHeader, font: { name: 'Arial', size: 16, bold: true }, height: 24 },
      { row: 3, text: cfg.alamat, font: { name: 'Arial', size: 10 }, height: 16 },
      { row: 4, text: cfg.kontak, font: { name: 'Arial', size: 10 }, height: 16 },
      { row: 5, text: cfg.emailKop, font: { name: 'Arial', size: 10 }, height: 16 }
    ];
    for (const kl of kopLines) {
      ws.mergeCells(`B${kl.row}:J${kl.row}`);
      const c = ws.getCell(`B${kl.row}`);
      c.value = kl.text;
      c.font = kl.font;
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getRow(kl.row).height = kl.height;
    }
    ws.getRow(6).height = 8;
    for (let c = 1; c <= 10; c++) {
      ws.getCell(6, c).border = { bottom: { style: 'double', color: { argb: 'FF000000' } } };
    }

    ws.mergeCells('A8:J8');
    ws.getCell('A8').value = 'DAFTAR RIWAYAT PEMBELIAN & PENYESUAIAN HARGA RATA-RATA';
    ws.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells('A9:J9');
    ws.getCell('A9').value = `Dicetak per ${tglUpper}`;
    ws.getCell('A9').font = { name: 'Arial', size: 9.5, italic: true };
    ws.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    const headers = ['NO', 'TANGGAL', 'NO. BUKTI', 'KODE NUSP', 'NAMA BARANG', 'PENYEDIA / TOKO', 'QTY', 'HARGA BELI', 'TOTAL (Rp)', 'HARGA BARU'];
    ws.getRow(11).height = 20;
    for (let c = 1; c <= 10; c++) {
      const cell = ws.getCell(11, c);
      cell.value = headers[c - 1];
      cell.font = { name: 'Calibri', size: 10, bold: true };
      cell.alignment = { horizontal: 'center', vertical: 'middle' };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 10 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    const startR = 12;
    list.forEach((p, idx) => {
      const r = startR + idx;
      const isLast = idx === list.length - 1;
      ws.getRow(r).height = 18;
      ws.getCell(r, 1).value = idx + 1;
      ws.getCell(r, 2).value = formatTanggalPendek(p.tanggal);
      ws.getCell(r, 3).value = p.no_dokumen || '-';
      ws.getCell(r, 4).value = p.kode_sku || '-';
      ws.getCell(r, 5).value = p.nama_barang || '-';
      ws.getCell(r, 6).value = p.penyedia || '-';
      ws.getCell(r, 7).value = Number(p.qty_masuk || 0);
      ws.getCell(r, 8).value = Number(p.harga_beli || 0);
      ws.getCell(r, 9).value = { formula: `G${r}*H${r}`, result: Number(p.total_beli || 0) };
      ws.getCell(r, 10).value = Number(p.harga_baru || 0);

      ws.getCell(r, 7).numFmt = '#,##0';
      ws.getCell(r, 8).numFmt = accountingFmt;
      ws.getCell(r, 9).numFmt = accountingFmt;
      ws.getCell(r, 10).numFmt = accountingFmt;

      for (let c = 1; c <= 10; c++) {
        const cell = ws.getCell(r, c);
        cell.font = { name: 'Calibri', size: 9.5 };
        cell.alignment = {
          horizontal: c === 1 || c === 2 ? 'center' : c >= 7 ? 'right' : 'left',
          vertical: 'middle',
          wrapText: c === 5 || c === 6
        };
        cell.border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 10 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    const totR = startR + list.length;
    const sumQty = list.reduce((s, p) => s + Number(p.qty_masuk || 0), 0);
    const sumVal = list.reduce((s, p) => s + Number(p.total_beli || 0), 0);
    ws.getRow(totR).height = 20;
    ws.mergeCells(`A${totR}:F${totR}`);
    ws.getCell(totR, 1).value = 'JUMLAH TOTAL PEMBELIAN';
    ws.getCell(totR, 7).value = { formula: `SUM(G${startR}:G${totR - 1})`, result: sumQty };
    ws.getCell(totR, 9).value = { formula: `SUM(I${startR}:I${totR - 1})`, result: sumVal };
    ws.getCell(totR, 7).numFmt = '#,##0';
    ws.getCell(totR, 9).numFmt = accountingFmt;
    for (let c = 1; c <= 10; c++) {
      const cell = ws.getCell(totR, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.alignment = { horizontal: c >= 7 ? 'right' : 'left', vertical: 'middle' };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 10 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filename = `RIWAYAT-PEMBELIAN-${toLocalDateStr()}.xlsx`;
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    DB.toast(`File ${filename} berhasil diunduh (kertas ${paper === 'FOLIO' ? 'F4/Folio' : 'A4'}).`);
  }

  function printPurchaseHistory() {
    const list = ensurePurchaseArray(DB.getData()).filter((p) => p.status !== 'DIBATALKAN');
    if (list.length === 0) {
      DB.toast('Belum ada riwayat pembelian aktif untuk dicetak.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const paper = getPaperSize();
    const tglUpper = formatTanggalUpper(new Date());
    const sumVal = list.reduce((s, p) => s + Number(p.total_beli || 0), 0);

    applyPrintPageRule(paper, 'landscape');

    const rowsHtml = list
      .map(
        (p, idx) => `
          <tr>
            <td style="border:1px solid #000;padding:3px 4px;text-align:center;">${idx + 1}</td>
            <td style="border:1px solid #000;padding:3px 4px;text-align:center;white-space:nowrap;">${DB.esc(formatTanggalPendek(p.tanggal))}</td>
            <td style="border:1px solid #000;padding:3px 4px;font-family:monospace;font-size:7.5pt;">${DB.esc(p.no_dokumen || '-')}</td>
            <td style="border:1px solid #000;padding:3px 4px;">${DB.esc(p.nama_barang)}</td>
            <td style="border:1px solid #000;padding:3px 4px;">${DB.esc(p.penyedia || '-')}</td>
            <td style="border:1px solid #000;padding:3px 4px;text-align:right;">${Number(p.qty_masuk).toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 4px;text-align:right;">${Number(p.harga_beli).toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 4px;text-align:right;">${Number(p.total_beli).toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 4px;text-align:right;">${Number(p.harga_baru).toLocaleString('id-ID')}</td>
          </tr>
        `
      )
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <div style="font-family:Arial,sans-serif;font-size:8.5pt;color:#000;">
        <div style="display:flex;align-items:center;gap:14px;border-bottom:4px double #000;padding-bottom:8px;margin-bottom:12px;">
          <img src="data:image/png;base64,${LOGO_SALATIGA_B64}" alt="Logo Pemkot Salatiga" style="width:84px;height:120px;object-fit:contain;flex-shrink:0;margin-top:-7px;" />
          <div style="flex:1;text-align:center;line-height:1.35;">
            <div style="font-size:12pt;letter-spacing:0.8px;">${DB.esc(cfg.pemda)}</div>
            <div style="font-size:15pt;font-weight:bold;">${DB.esc(cfg.instansiHeader)}</div>
            <div style="font-size:9pt;">${DB.esc(cfg.alamat)}</div>
            <div style="font-size:9pt;">${DB.esc(cfg.kontak)}</div>
            <div style="font-size:9pt;">${DB.esc(cfg.emailKop)}</div>
          </div>
        </div>

        <div style="text-align:center;margin-bottom:10px;">
          <div style="font-size:11.5pt;font-weight:bold;text-decoration:underline;">DAFTAR RIWAYAT PEMBELIAN & PENYESUAIAN HARGA RATA-RATA</div>
          <div style="font-size:8.5pt;font-style:italic;">Dicetak per ${DB.esc(tglUpper)}</div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:8pt;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1.5px solid #000;padding:4px;width:26px;">NO</th>
              <th style="border:1.5px solid #000;padding:4px;width:66px;">TGL</th>
              <th style="border:1.5px solid #000;padding:4px;width:100px;">NO. BUKTI</th>
              <th style="border:1.5px solid #000;padding:4px;text-align:left;">NAMA BARANG</th>
              <th style="border:1.5px solid #000;padding:4px;width:120px;text-align:left;">PENYEDIA</th>
              <th style="border:1.5px solid #000;padding:4px;width:48px;">QTY</th>
              <th style="border:1.5px solid #000;padding:4px;width:72px;">HARGA BELI</th>
              <th style="border:1.5px solid #000;padding:4px;width:82px;">TOTAL (Rp)</th>
              <th style="border:1.5px solid #000;padding:4px;width:72px;">HARGA BARU</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr style="font-weight:bold;background:#f8fafc;">
              <td colspan="7" style="border:1.5px solid #000;padding:5px 6px;">JUMLAH TOTAL PEMBELIAN</td>
              <td style="border:1.5px solid #000;padding:5px 4px;text-align:right;">${sumVal.toLocaleString('id-ID')}</td>
              <td style="border:1.5px solid #000;padding:5px 4px;"></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    setTimeout(() => window.print(), 160);
  }

  // ==================== INISIALISASI ====================

  function boot() {
    injectUI();
    patchExcelJsAndPrints();
    applyPrintPageRule(getPaperSize(), 'portrait');
    setTimeout(() => {
      injectPaperSelectorsIntoModals();
      bindExistingPaperDropdowns();
      patchExcelJsAndPrints();
    }, 300);

    if (window.DB && typeof DB.refreshAll === 'function' && !DB.refreshAll._hfPatched) {
      const origRefresh = DB.refreshAll.bind(DB);
      const wrapped = function () {
        const res = origRefresh();
        try {
          injectUI();
          syncAllPaperDropdowns(getPaperSize());
        } catch {
          // Jangan ganggu refresh utama
        }
        return res;
      };
      wrapped._hfPatched = true;
      DB.refreshAll = wrapped;
    }
  }

  window.HargaFolio = {
    openModal,
    closeModal,
    setTab,
    setPaperSize,
    setPricingMethod,
    onBeliSearch,
    onSelectBeliBarang,
    updateBeliPreview,
    submitPurchase,
    onHistSearch,
    requestCancelPurchase,
    downloadPurchaseExcel,
    printPurchaseHistory
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
