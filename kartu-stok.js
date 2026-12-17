(function () {
  // Logo Pemerintah Kota Salatiga (sama dengan BA Stock Opname 2026.xlsx)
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

  const BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const BULAN_PANJANG = [
    'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
    'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
  ];

  let activeMode = 'KARTU'; // 'KARTU' | 'BUKU'
  let selectedBarangId = '';
  let itemFilterText = '';

  function getOfficialConfig() {
    const prof = DB.getData().profile || {};
    return { ...DEFAULT_OFFICIAL, ...(prof.baOfficial || {}) };
  }

  function getActiveBarang() {
    return DB.getData()
      .barang.filter((b) => b.is_active !== false)
      .slice()
      .sort((a, b) => String(a.nama_barang || '').localeCompare(String(b.nama_barang || ''), 'id'));
  }

  // ==================== UTILITAS TANGGAL & NAMA SHEET ====================

  function toLocalDateStr(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatTanggalPendek(isoOrDate) {
    if (!isoOrDate) return '-';
    const raw = /^\d{4}-\d{2}-\d{2}$/.test(String(isoOrDate)) ? `${isoOrDate}T00:00:00` : isoOrDate;
    const d = new Date(raw);
    if (isNaN(d.getTime())) return '-';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }

  function formatTanggalPanjang(dateStr) {
    const raw = dateStr ? `${dateStr}T00:00:00` : new Date().toISOString();
    const d = new Date(raw);
    if (isNaN(d.getTime())) return '';
    return `${String(d.getDate()).padStart(2, '0')} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`;
  }

  function getPresetRange(preset, yearVal) {
    const y = Math.max(2000, Math.min(2100, Number(yearVal) || new Date().getFullYear()));
    switch (preset) {
      case 'TW1':
        return { from: `${y}-01-01`, to: `${y}-03-31`, label: `Triwulan I ${y} (01 Jan – 31 Mar ${y})` };
      case 'TW2':
        return { from: `${y}-04-01`, to: `${y}-06-30`, label: `Triwulan II ${y} (01 Apr – 30 Jun ${y})` };
      case 'TW3':
        return { from: `${y}-07-01`, to: `${y}-09-30`, label: `Triwulan III ${y} (01 Jul – 30 Sep ${y})` };
      case 'TW4':
        return { from: `${y}-10-01`, to: `${y}-12-31`, label: `Triwulan IV ${y} (01 Okt – 31 Des ${y})` };
      case 'TAHUN':
        return { from: `${y}-01-01`, to: `${y}-12-31`, label: `Tahun ${y} (01 Jan – 31 Des ${y})` };
      default:
        return { from: '', to: '', label: 'Semua Periode' };
    }
  }

  function getCurrentPeriodInfo() {
    const preset = document.getElementById('ks-preset')?.value || 'SEMUA';
    const year = document.getElementById('ks-year')?.value || String(new Date().getFullYear());
    const from = document.getElementById('ks-date-from')?.value || '';
    const to = document.getElementById('ks-date-to')?.value || '';

    let label = 'Semua Periode';
    if (preset !== 'CUSTOM' && preset !== 'SEMUA') {
      label = getPresetRange(preset, year).label;
    } else if (from && to) {
      label = `${formatTanggalPendek(from)} s.d. ${formatTanggalPendek(to)}`;
    } else if (from) {
      label = `Mulai ${formatTanggalPendek(from)}`;
    } else if (to) {
      label = `Sampai dengan ${formatTanggalPendek(to)}`;
    }

    const tglCetak = to || toLocalDateStr(new Date().toISOString());
    return { preset, year, from, to, label, tglCetak, tglCetakUpper: formatTanggalPanjang(tglCetak) };
  }

  function makeSafeSheetName(usedSet, prefix, rawName) {
    const clean = String(rawName || 'Barang')
      .replace(/[\\/?*[\]:]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const basePrefix = prefix ? `${prefix}.` : '';
    let candidate = (basePrefix + clean).slice(0, 31).trim();
    if (!candidate) candidate = `${basePrefix}Item`.slice(0, 31);

    let finalName = candidate;
    let counter = 2;
    while (usedSet.has(finalName.toLowerCase())) {
      const suffix = `_${counter}`;
      finalName = candidate.slice(0, 31 - suffix.length).trim() + suffix;
      counter++;
    }
    usedSet.add(finalName.toLowerCase());
    return finalName;
  }

  // ==================== PERHITUNGAN KARTU STOK / 28.b ====================

  function hasValidNumber(v) {
    if (v === null || v === undefined || v === '') return false;
    return Number.isFinite(Number(v));
  }

  function getTxDelta(tx) {
    if (hasValidNumber(tx?.saldo_sebelum) && hasValidNumber(tx?.saldo_sesudah)) {
      return Number(tx.saldo_sesudah) - Number(tx.saldo_sebelum);
    }
    const jml = Number(tx?.jumlah || 0);
    const jenis = String(tx?.jenis_transaksi || '').toUpperCase();
    if (jenis === 'KELUAR' && jml > 0) return -jml;
    return jml;
  }

  function buildKartuBarang(brg, dateFrom, dateTo) {
    const allTx = DB.getData()
      .transaksi.filter((t) => t.barang_id === brg.id)
      .slice()
      .sort((a, b) => {
        const ta = new Date(a.tanggal_transaksi || 0).getTime();
        const tb = new Date(b.tanggal_transaksi || 0).getTime();
        if (Number.isFinite(ta) && Number.isFinite(tb) && ta !== tb) return ta - tb;
        return String(a.tanggal_transaksi || '').localeCompare(String(b.tanggal_transaksi || ''));
      });

    const beforeTx = [];
    const inRangeTx = [];
    const afterTx = [];

    for (const tx of allTx) {
      const dStr = toLocalDateStr(tx.tanggal_transaksi);
      if (dateFrom && dStr && dStr < dateFrom) beforeTx.push(tx);
      else if (dateTo && dStr && dStr > dateTo) afterTx.push(tx);
      else inRangeTx.push(tx);
    }

    const masterStok = Number(brg.stok_saat_ini || 0);
    const hargaSatuan = Number(brg.harga_satuan || 0);
    let saldoAwal = masterStok;

    if (beforeTx.length > 0) {
      const lastBefore = beforeTx[beforeTx.length - 1];
      if (hasValidNumber(lastBefore.saldo_sesudah)) {
        saldoAwal = Number(lastBefore.saldo_sesudah);
      } else {
        const laterDelta = [...inRangeTx, ...afterTx].reduce((s, t) => s + getTxDelta(t), 0);
        saldoAwal = masterStok - laterDelta;
      }
    } else if (inRangeTx.length > 0) {
      const firstIn = inRangeTx[0];
      if (hasValidNumber(firstIn.saldo_sebelum)) {
        saldoAwal = Number(firstIn.saldo_sebelum);
      } else {
        const allFromHereDelta = [...inRangeTx, ...afterTx].reduce((s, t) => s + getTxDelta(t), 0);
        saldoAwal = masterStok - allFromHereDelta;
      }
    } else if (afterTx.length > 0 && hasValidNumber(afterTx[0].saldo_sebelum)) {
      saldoAwal = Number(afterTx[0].saldo_sebelum);
    }

    let running = saldoAwal;
    let totalMasuk = 0;
    let totalKeluar = 0;
    const rows = [];

    for (const tx of inRangeTx) {
      const delta = getTxDelta(tx);
      const masuk = delta > 0 ? delta : 0;
      const keluar = delta < 0 ? Math.abs(delta) : 0;
      running = running + masuk - keluar;
      totalMasuk += masuk;
      totalKeluar += keluar;

      const jenis = String(tx.jenis_transaksi || '').toUpperCase();
      const ket = String(tx.keterangan || '').trim();
      const actor = String(tx.actor_name || '').trim();

      let uraian = ket;
      if (jenis === 'OPNAME' || jenis === 'PENYESUAIAN' || jenis === 'ADJUSTMENT') {
        uraian = `[${jenis}] ${ket || 'Penyesuaian hasil stock opname'}`;
      } else if (!uraian) {
        if (jenis === 'KELUAR') uraian = 'Pengeluaran barang';
        else if (jenis === 'MASUK') uraian = 'Penerimaan barang';
        else uraian = jenis || 'Mutasi stok';
      }
      if (actor && !uraian.toLowerCase().includes(actor.toLowerCase())) {
        uraian += ` — ${actor}`;
      }

      rows.push({
        tx,
        tanggalTampil: formatTanggalPendek(tx.tanggal_transaksi),
        noBukti: String(tx.no_dokumen || '-').trim() || '-',
        jenis,
        uraian,
        masuk,
        keluar,
        saldo: running,
        harga: hargaSatuan,
        nilaiSaldo: running * hargaSatuan
      });
    }

    const todayStr = toLocalDateStr(new Date().toISOString());
    const isUpToNow = !dateTo || dateTo >= todayStr;
    const hasMismatch = isUpToNow && running !== masterStok;
    const hasActivityOrStock =
      saldoAwal !== 0 || totalMasuk !== 0 || totalKeluar !== 0 || running !== 0 || rows.length > 0;

    return {
      brg,
      saldoAwal,
      totalMasuk,
      totalKeluar,
      saldoAkhir: running,
      hargaSatuan,
      nilaiAwal: saldoAwal * hargaSatuan,
      nilaiAkhir: running * hargaSatuan,
      rows,
      masterStok,
      hasMismatch,
      hasActivityOrStock
    };
  }

  function buildBukuPersediaan(dateFrom, dateTo, hideEmpty) {
    const items = getActiveBarang();
    const cards = [];
    for (const brg of items) {
      const card = buildKartuBarang(brg, dateFrom, dateTo);
      if (hideEmpty && !card.hasActivityOrStock) continue;
      cards.push(card);
    }

    const totals = cards.reduce(
      (acc, c) => {
        acc.saldoAwal += c.saldoAwal;
        acc.masuk += c.totalMasuk;
        acc.keluar += c.totalKeluar;
        acc.saldoAkhir += c.saldoAkhir;
        acc.nilaiAkhir += c.nilaiAkhir;
        return acc;
      },
      { saldoAwal: 0, masuk: 0, keluar: 0, saldoAkhir: 0, nilaiAkhir: 0 }
    );

    return { cards, totals };
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Tombol di halaman Master Barang
    const addBrgBtn = document.querySelector('#page-barang button[onclick*="openBarangModal"]');
    if (addBrgBtn && !document.getElementById('btn-barang-kartu-stok')) {
      if (addBrgBtn.parentElement) addBrgBtn.parentElement.classList.add('flex-wrap');
      const btn = document.createElement('button');
      btn.id = 'btn-barang-kartu-stok';
      btn.type = 'button';
      btn.onclick = () => window.KartuStok.openModal('KARTU');
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="book-text" class="w-4 h-4"></i> Kartu Stok';
      addBrgBtn.parentElement?.insertBefore(btn, addBrgBtn);
    }

    // 2. Tombol di bar halaman Mutasi Stok
    const mutasiBar = document.getElementById('mutasi-barcode-bar');
    if (mutasiBar && !document.getElementById('btn-mutasi-kartu-stok')) {
      const actionsWrap = mutasiBar.querySelector('div.flex.flex-wrap');
      if (actionsWrap) {
        const btn = document.createElement('button');
        btn.id = 'btn-mutasi-kartu-stok';
        btn.type = 'button';
        btn.onclick = () => window.KartuStok.openModal('BUKU');
        btn.className =
          'inline-flex items-center gap-1.5 px-3 py-2 bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold rounded-lg';
        btn.innerHTML = '<i data-lucide="book-text" class="w-4 h-4"></i> Buku 28.b';
        actionsWrap.appendChild(btn);
      }
    }

    // 3. Tombol di halaman Stock Opname (berdampingan dengan BA & Lampiran 13)
    const baBtn = document.getElementById('btn-open-ba-resmi');
    if (baBtn && !document.getElementById('btn-opname-kartu-stok')) {
      const btn = document.createElement('button');
      btn.id = 'btn-opname-kartu-stok';
      btn.type = 'button';
      btn.onclick = () => window.KartuStok.openModal('BUKU');
      btn.className =
        'inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="book-text" class="w-4 h-4"></i> Buku 28.b';
      baBtn.parentElement?.insertBefore(btn, baBtn);
    }

    // 4. Modal Kartu Stok / Buku Persediaan
    if (!document.getElementById('modal-kartu-stok')) {
      const modal = document.createElement('div');
      modal.id = 'modal-kartu-stok';
      modal.className =
        'no-print hidden fixed inset-0 z-[59] bg-slate-900/75 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Kartu Stok & Buku Persediaan (28.b)</h3>
              <p class="text-xs text-slate-500">Riwayat mutasi masuk, keluar, sisa saldo berjalan & nilai rupiah per barang maupun rekap keseluruhan.</p>
            </div>
            <button type="button" onclick="KartuStok.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="p-3 bg-slate-50 border-b border-slate-200 space-y-2.5 shrink-0">
            <div class="flex flex-wrap gap-2">
              <button id="ks-tab-kartu" type="button" onclick="KartuStok.setMode('KARTU')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">
                Kartu Per Barang
              </button>
              <button id="ks-tab-buku" type="button" onclick="KartuStok.setMode('BUKU')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">
                Buku Persediaan (Semua Barang)
              </button>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Periode</label>
                <select id="ks-preset" onchange="KartuStok.onPresetChange()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white">
                  <option value="SEMUA">Semua Periode</option>
                  <option value="TW1">Triwulan I (Jan–Mar)</option>
                  <option value="TW2">Triwulan II (Apr–Jun)</option>
                  <option value="TW3">Triwulan III (Jul–Sep)</option>
                  <option value="TW4">Triwulan IV (Okt–Des)</option>
                  <option value="TAHUN">Satu Tahun Penuh</option>
                  <option value="CUSTOM">Tanggal Kustom</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Tahun</label>
                <input id="ks-year" type="number" min="2000" max="2100" onchange="KartuStok.onPresetChange()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Dari Tanggal</label>
                <input id="ks-date-from" type="date" onchange="KartuStok.onDateManualChange()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Sampai Tanggal</label>
                <input id="ks-date-to" type="date" onchange="KartuStok.onDateManualChange()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white" />
              </div>
            </div>

            <div id="ks-kartu-controls" class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input id="ks-item-search" type="text" oninput="KartuStok.onItemSearch(this.value)" placeholder="Cari nama barang / NUSP..." class="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white" />
              <select id="ks-item-select" onchange="KartuStok.onSelectBarang(this.value)" class="sm:col-span-2 px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white font-medium"></select>
            </div>

            <div id="ks-buku-controls" class="hidden flex flex-wrap gap-x-4 gap-y-2 pt-0.5 text-xs text-slate-700">
              <label class="inline-flex items-center gap-1.5 cursor-pointer">
                <input id="ks-hide-empty" type="checkbox" onchange="KartuStok.renderPreview()" class="rounded text-sky-600" />
                <span>Sembunyikan barang saldo 0 & tanpa mutasi</span>
              </label>
              <label class="inline-flex items-center gap-1.5 cursor-pointer">
                <input id="ks-include-sheets" type="checkbox" checked class="rounded text-sky-600" />
                <span>Sertakan sheet Kartu Stok per barang di file Excel</span>
              </label>
            </div>
          </div>

          <div id="ks-preview-area" class="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 min-h-[260px]"></div>

          <div class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <p id="ks-footer-info" class="text-xs text-slate-500">Siap dicetak / diekspor ke Excel.</p>
            <div class="flex flex-wrap justify-end gap-2">
              <button type="button" onclick="KartuStok.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
                Tutup
              </button>
              <button type="button" onclick="KartuStok.printReport()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
                <i data-lucide="printer" class="w-4 h-4"></i> Cetak / Simpan PDF
              </button>
              <button type="button" onclick="KartuStok.downloadExcel()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
                <i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Unduh Excel (.xlsx)
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function populateBarangSelect() {
    const sel = document.getElementById('ks-item-select');
    if (!sel) return;

    const q = itemFilterText.trim().toLowerCase();
    const list = getActiveBarang().filter((b) => {
      if (!q) return true;
      return [b.nama_barang, b.kode_sku, b.barcode, b.kategori, b.lokasi_rak]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (list.length === 0) {
      sel.innerHTML = '<option value="">— Barang tidak ditemukan —</option>';
      return;
    }

    if (!selectedBarangId || !list.some((b) => b.id === selectedBarangId)) {
      selectedBarangId = list[0].id;
    }

    sel.innerHTML = list
      .map(
        (b) =>
          `<option value="${DB.esc(b.id)}" ${b.id === selectedBarangId ? 'selected' : ''}>${DB.esc(b.nama_barang)} (${DB.esc(b.kode_sku || '-')}) — Stok: ${Number(b.stok_saat_ini || 0)} ${DB.esc(b.satuan || '')}</option>`
      )
      .join('');
  }

  function updateTabStyles() {
    const tabKartu = document.getElementById('ks-tab-kartu');
    const tabBuku = document.getElementById('ks-tab-buku');
    const kartuCtrl = document.getElementById('ks-kartu-controls');
    const bukuCtrl = document.getElementById('ks-buku-controls');

    const activeCls = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 text-white transition';
    const idleCls = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';

    if (tabKartu) tabKartu.className = activeMode === 'KARTU' ? activeCls : idleCls;
    if (tabBuku) tabBuku.className = activeMode === 'BUKU' ? activeCls : idleCls;
    if (kartuCtrl) kartuCtrl.classList.toggle('hidden', activeMode !== 'KARTU');
    if (bukuCtrl) bukuCtrl.classList.toggle('hidden', activeMode !== 'BUKU');
  }

  function openModal(mode = 'KARTU', barangId = '') {
    injectUI();
    activeMode = mode === 'BUKU' ? 'BUKU' : 'KARTU';
    if (barangId) selectedBarangId = barangId;

    const yearEl = document.getElementById('ks-year');
    if (yearEl && !yearEl.value) {
      yearEl.value = String(new Date().getFullYear());
    }

    itemFilterText = '';
    const searchEl = document.getElementById('ks-item-search');
    if (searchEl) searchEl.value = '';

    populateBarangSelect();
    updateTabStyles();
    renderPreview();

    document.getElementById('modal-kartu-stok')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeModal() {
    document.getElementById('modal-kartu-stok')?.classList.add('hidden');
  }

  function setMode(mode) {
    activeMode = mode === 'BUKU' ? 'BUKU' : 'KARTU';
    updateTabStyles();
    renderPreview();
  }

  function openBarangCard(barangId) {
    selectedBarangId = barangId;
    setMode('KARTU');
    populateBarangSelect();
    renderPreview();
  }

  function onPresetChange() {
    const preset = document.getElementById('ks-preset')?.value || 'SEMUA';
    const year = document.getElementById('ks-year')?.value || String(new Date().getFullYear());
    if (preset !== 'CUSTOM') {
      const range = getPresetRange(preset, year);
      const fromEl = document.getElementById('ks-date-from');
      const toEl = document.getElementById('ks-date-to');
      if (fromEl) fromEl.value = range.from;
      if (toEl) toEl.value = range.to;
    }
    renderPreview();
  }

  function onDateManualChange() {
    const presetEl = document.getElementById('ks-preset');
    if (presetEl) presetEl.value = 'CUSTOM';
    renderPreview();
  }

  function onItemSearch(val) {
    itemFilterText = val;
    populateBarangSelect();
    renderPreview();
  }

  function onSelectBarang(id) {
    selectedBarangId = id;
    renderPreview();
  }

  // ==================== PREVIEW DI LAYAR ====================

  function renderPreview() {
    const area = document.getElementById('ks-preview-area');
    const footerInfo = document.getElementById('ks-footer-info');
    if (!area) return;

    const items = getActiveBarang();
    if (items.length === 0) {
      area.innerHTML = `<div class="py-12 text-center text-sm text-slate-500">Belum ada barang aktif di Master Barang.</div>`;
      if (footerInfo) footerInfo.textContent = '0 barang aktif.';
      return;
    }

    const period = getCurrentPeriodInfo();

    if (activeMode === 'KARTU') {
      const brg = items.find((b) => b.id === selectedBarangId) || items[0];
      selectedBarangId = brg.id;
      const card = buildKartuBarang(brg, period.from, period.to);

      const warningHtml = card.hasMismatch
        ? `<div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
            Catatan: Saldo akhir berdasarkan riwayat mutasi (<strong>${card.saldoAkhir.toLocaleString('id-ID')}</strong>) berbeda dengan stok master saat ini (<strong>${card.masterStok.toLocaleString('id-ID')}</strong>), kemungkinan ada penyesuaian manual langsung di Master Barang.
           </div>`
        : '';

      const txRowsHtml =
        card.rows.length > 0
          ? card.rows
              .map(
                (r, idx) => `
              <tr class="hover:bg-slate-50">
                <td class="border border-slate-200 px-2 py-1.5 text-center">${idx + 1}</td>
                <td class="border border-slate-200 px-2 py-1.5 whitespace-nowrap">${DB.esc(r.tanggalTampil)}</td>
                <td class="border border-slate-200 px-2 py-1.5 font-mono text-[11px] whitespace-nowrap">${DB.esc(r.noBukti)}</td>
                <td class="border border-slate-200 px-2.5 py-1.5">${DB.esc(r.uraian)}</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right font-medium text-emerald-700">${r.masuk > 0 ? r.masuk.toLocaleString('id-ID') : '-'}</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right font-medium text-red-600">${r.keluar > 0 ? r.keluar.toLocaleString('id-ID') : '-'}</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right font-bold text-slate-900">${r.saldo.toLocaleString('id-ID')}</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap">${DB.formatRupiah(r.nilaiSaldo)}</td>
              </tr>`
              )
              .join('')
          : `<tr><td colspan="8" class="border border-slate-200 px-3 py-6 text-center text-slate-400 italic">Tidak ada mutasi masuk/keluar pada periode ${DB.esc(period.label)}.</td></tr>`;

      area.innerHTML = `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div>
            <p class="font-bold text-slate-900 text-sm">${DB.esc(brg.nama_barang)}</p>
            <p class="text-slate-600">Kode NUSP: <span class="font-mono font-semibold">${DB.esc(brg.kode_sku || '-')}</span></p>
            <p class="text-slate-500">Kategori: ${DB.esc(brg.kategori || '-')}</p>
          </div>
          <div class="sm:text-right">
            <p class="text-slate-600">Satuan: <strong>${DB.esc(brg.satuan || '-')}</strong> • Rak: <strong>${DB.esc(brg.lokasi_rak || '-')}</strong></p>
            <p class="text-slate-600">Harga Satuan: <strong>${DB.formatRupiah(card.hargaSatuan)}</strong></p>
            <p class="text-slate-500">Periode: <strong>${DB.esc(period.label)}</strong></p>
          </div>
        </div>

        ${warningHtml}

        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          <div class="p-2.5 rounded-lg border border-slate-200 bg-white">
            <p class="text-slate-500 text-[11px]">Saldo Awal</p>
            <p class="text-base font-bold text-slate-800">${card.saldoAwal.toLocaleString('id-ID')}</p>
          </div>
          <div class="p-2.5 rounded-lg border border-emerald-200 bg-emerald-50/50">
            <p class="text-emerald-700 text-[11px]">Total Masuk (+)</p>
            <p class="text-base font-bold text-emerald-700">${card.totalMasuk.toLocaleString('id-ID')}</p>
          </div>
          <div class="p-2.5 rounded-lg border border-red-200 bg-red-50/50">
            <p class="text-red-700 text-[11px]">Total Keluar (-)</p>
            <p class="text-base font-bold text-red-700">${card.totalKeluar.toLocaleString('id-ID')}</p>
          </div>
          <div class="p-2.5 rounded-lg border border-sky-200 bg-sky-50/60">
            <p class="text-sky-800 text-[11px]">Saldo Akhir</p>
            <p class="text-base font-bold text-sky-900">${card.saldoAkhir.toLocaleString('id-ID')} <span class="text-xs font-normal">${DB.esc(brg.satuan || '')}</span></p>
          </div>
          <div class="col-span-2 sm:col-span-1 p-2.5 rounded-lg border border-slate-200 bg-white">
            <p class="text-slate-500 text-[11px]">Nilai Persediaan</p>
            <p class="text-sm font-bold text-slate-900 mt-0.5">${DB.formatRupiah(card.nilaiAkhir)}</p>
          </div>
        </div>

        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-xs border-collapse min-w-[680px]">
            <thead class="bg-slate-100 text-slate-700">
              <tr>
                <th class="border border-slate-200 px-2 py-2 w-10">No</th>
                <th class="border border-slate-200 px-2 py-2 w-24">Tanggal</th>
                <th class="border border-slate-200 px-2 py-2 w-28">No. Bukti</th>
                <th class="border border-slate-200 px-2.5 py-2 text-left">Uraian / Keterangan</th>
                <th class="border border-slate-200 px-2 py-2 w-16 text-right">Masuk</th>
                <th class="border border-slate-200 px-2 py-2 w-16 text-right">Keluar</th>
                <th class="border border-slate-200 px-2 py-2 w-16 text-right">Sisa</th>
                <th class="border border-slate-200 px-2 py-2 w-28 text-right">Nilai Saldo</th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-sky-50/40 font-medium">
                <td class="border border-slate-200 px-2 py-1.5 text-center">-</td>
                <td class="border border-slate-200 px-2 py-1.5">${period.from ? DB.esc(formatTanggalPendek(period.from)) : '-'}</td>
                <td class="border border-slate-200 px-2 py-1.5">-</td>
                <td class="border border-slate-200 px-2.5 py-1.5 italic">Saldo Awal Periode</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right">-</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right">-</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right font-bold">${card.saldoAwal.toLocaleString('id-ID')}</td>
                <td class="border border-slate-200 px-2 py-1.5 text-right">${DB.formatRupiah(card.nilaiAwal)}</td>
              </tr>
              ${txRowsHtml}
              <tr class="bg-slate-100 font-bold">
                <td colspan="4" class="border border-slate-200 px-2.5 py-2 text-left">JUMLAH / SALDO AKHIR PERIODE</td>
                <td class="border border-slate-200 px-2 py-2 text-right text-emerald-700">${card.totalMasuk > 0 ? card.totalMasuk.toLocaleString('id-ID') : '-'}</td>
                <td class="border border-slate-200 px-2 py-2 text-right text-red-700">${card.totalKeluar > 0 ? card.totalKeluar.toLocaleString('id-ID') : '-'}</td>
                <td class="border border-slate-200 px-2 py-2 text-right text-slate-900">${card.saldoAkhir.toLocaleString('id-ID')}</td>
                <td class="border border-slate-200 px-2 py-2 text-right text-slate-900">${DB.formatRupiah(card.nilaiAkhir)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;

      if (footerInfo) {
        footerInfo.textContent = `${card.rows.length} transaksi pada periode ini.`;
      }
      return;
    }

    // Mode BUKU PERSEDIAAN (Rekap Semua Barang)
    const hideEmpty = document.getElementById('ks-hide-empty')?.checked ?? false;
    const { cards, totals } = buildBukuPersediaan(period.from, period.to, hideEmpty);

    const rowsHtml =
      cards.length > 0
        ? cards
            .map(
              (c, idx) => `
            <tr class="hover:bg-sky-50/40">
              <td class="border border-slate-200 px-2 py-1.5 text-center">${idx + 1}</td>
              <td class="border border-slate-200 px-2 py-1.5 font-mono text-[11px] whitespace-nowrap">${DB.esc(c.brg.kode_sku || '-')}</td>
              <td class="border border-slate-200 px-2.5 py-1.5">
                <button type="button" onclick="KartuStok.openBarangCard('${DB.esc(c.brg.id)}')" class="text-left font-medium text-sky-700 hover:underline">
                  ${DB.esc(c.brg.nama_barang)}
                </button>
              </td>
              <td class="border border-slate-200 px-2 py-1.5 text-center">${DB.esc(c.brg.satuan || '-')}</td>
              <td class="border border-slate-200 px-2 py-1.5 text-right">${c.saldoAwal.toLocaleString('id-ID')}</td>
              <td class="border border-slate-200 px-2 py-1.5 text-right text-emerald-700 font-medium">${c.totalMasuk > 0 ? c.totalMasuk.toLocaleString('id-ID') : '-'}</td>
              <td class="border border-slate-200 px-2 py-1.5 text-right text-red-600 font-medium">${c.totalKeluar > 0 ? c.totalKeluar.toLocaleString('id-ID') : '-'}</td>
              <td class="border border-slate-200 px-2 py-1.5 text-right font-bold">${c.saldoAkhir.toLocaleString('id-ID')}</td>
              <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap">${DB.formatRupiah(c.nilaiAkhir)}</td>
            </tr>`
            )
            .join('')
        : `<tr><td colspan="9" class="border border-slate-200 px-3 py-8 text-center text-slate-400">Tidak ada barang yang cocok dengan filter periode ini.</td></tr>`;

    area.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div class="p-2.5 rounded-lg border border-slate-200 bg-white">
          <p class="text-slate-500 text-[11px]">Jumlah Jenis Barang</p>
          <p class="text-base font-bold text-slate-900">${cards.length.toLocaleString('id-ID')}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-emerald-200 bg-emerald-50/50">
          <p class="text-emerald-700 text-[11px]">Total Unit Masuk (+)</p>
          <p class="text-base font-bold text-emerald-700">${totals.masuk.toLocaleString('id-ID')}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-red-200 bg-red-50/50">
          <p class="text-red-700 text-[11px]">Total Unit Keluar (-)</p>
          <p class="text-base font-bold text-red-700">${totals.keluar.toLocaleString('id-ID')}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-sky-200 bg-sky-50/60">
          <p class="text-sky-800 text-[11px]">Total Nilai Persediaan</p>
          <p class="text-sm font-bold text-sky-900 mt-0.5">${DB.formatRupiah(totals.nilaiAkhir)}</p>
        </div>
      </div>

      <p class="text-[11px] text-slate-500">Klik nama barang di tabel untuk langsung membuka Kartu Stok rinciannya. Periode aktif: <strong>${DB.esc(period.label)}</strong>.</p>

      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[760px]">
          <thead class="bg-slate-100 text-slate-700">
            <tr>
              <th class="border border-slate-200 px-2 py-2 w-10">No</th>
              <th class="border border-slate-200 px-2 py-2 w-36">Kode NUSP</th>
              <th class="border border-slate-200 px-2.5 py-2 text-left">Uraian / Nama Barang</th>
              <th class="border border-slate-200 px-2 py-2 w-16">Satuan</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Awal</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Masuk</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Keluar</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Akhir</th>
              <th class="border border-slate-200 px-2 py-2 w-28 text-right">Nilai Akhir</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr class="bg-slate-100 font-bold">
              <td colspan="4" class="border border-slate-200 px-2.5 py-2">JUMLAH TOTAL</td>
              <td class="border border-slate-200 px-2 py-2 text-right">${totals.saldoAwal.toLocaleString('id-ID')}</td>
              <td class="border border-slate-200 px-2 py-2 text-right text-emerald-700">${totals.masuk > 0 ? totals.masuk.toLocaleString('id-ID') : '-'}</td>
              <td class="border border-slate-200 px-2 py-2 text-right text-red-700">${totals.keluar > 0 ? totals.keluar.toLocaleString('id-ID') : '-'}</td>
              <td class="border border-slate-200 px-2 py-2 text-right">${totals.saldoAkhir.toLocaleString('id-ID')}</td>
              <td class="border border-slate-200 px-2 py-2 text-right">${DB.formatRupiah(totals.nilaiAkhir)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    if (footerInfo) {
      footerInfo.textContent = `${cards.length} jenis barang • Total nilai ${DB.formatRupiah(totals.nilaiAkhir)}.`;
    }
  }

  // ==================== EKSPOR EXCEL (.XLSX VIA EXCELJS) ====================

  function addKopSuratExcel(ws, logoId, cfg, totalCols) {
    const lastColLetter = String.fromCharCode(64 + totalCols);
    ws.addImage(logoId, {
      tl: { col: 0.15, row: 0.0 },
      ext: { width: 84, height: 120 }
    });

    const kopLines = [
      { row: 1, text: cfg.pemda, font: { name: 'Arial', size: 13, bold: false }, height: 20 },
      { row: 2, text: cfg.instansiHeader, font: { name: 'Arial', size: 16, bold: true }, height: 24 },
      { row: 3, text: cfg.alamat, font: { name: 'Arial', size: 10, bold: false }, height: 16 },
      { row: 4, text: cfg.kontak, font: { name: 'Arial', size: 10, bold: false }, height: 16 },
      { row: 5, text: cfg.emailKop, font: { name: 'Arial', size: 10, bold: false }, height: 16 }
    ];

    for (const kl of kopLines) {
      ws.mergeCells(`B${kl.row}:${lastColLetter}${kl.row}`);
      const c = ws.getCell(`B${kl.row}`);
      c.value = kl.text;
      c.font = kl.font;
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getRow(kl.row).height = kl.height;
    }

    ws.getRow(6).height = 8;
    for (let colIdx = 1; colIdx <= totalCols; colIdx++) {
      ws.getCell(6, colIdx).border = {
        bottom: { style: 'double', color: { argb: 'FF000000' } }
      };
    }
  }

  function addSignatureBlockExcel(ws, startRow, totalCols, rightStartCol, cfg, tglCetakUpper) {
    const lastColL = String.fromCharCode(64 + totalCols);
    const rightStartL = String.fromCharCode(64 + rightStartCol);

    const rKota = startRow;
    const rJab = startRow + 1;
    const rNama = startRow + 5;
    const rNip = startRow + 6;
    const rMengetahui = startRow + 8;
    const rJabKepala = startRow + 9;
    const rNamaKepala = startRow + 13;
    const rNipKepala = startRow + 14;

    ws.mergeCells(`${rightStartL}${rKota}:${lastColL}${rKota}`);
    ws.getCell(`${rightStartL}${rKota}`).value = `${cfg.kota},  ${tglCetakUpper}`;
    ws.getCell(`${rightStartL}${rKota}`).font = { name: 'Calibri', size: 10 };
    ws.getCell(`${rightStartL}${rKota}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`B${rJab}:D${rJab}`);
    ws.getCell(`B${rJab}`).value = 'PENGURUS BARANG PENGGUNA';
    ws.getCell(`B${rJab}`).font = { name: 'Arial Narrow', size: 10 };
    ws.getCell(`B${rJab}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`${rightStartL}${rJab}:${lastColL}${rJab}`);
    ws.getCell(`${rightStartL}${rJab}`).value = 'PEMBANTU PENGURUS BARANG PENGGUNA';
    ws.getCell(`${rightStartL}${rJab}`).font = { name: 'Arial Narrow', size: 10 };
    ws.getCell(`${rightStartL}${rJab}`).alignment = { horizontal: 'center' };

    ws.getRow(rJab + 1).height = 15;
    ws.getRow(rJab + 2).height = 15;
    ws.getRow(rJab + 3).height = 15;

    ws.mergeCells(`B${rNama}:D${rNama}`);
    ws.getCell(`B${rNama}`).value = cfg.pihak1Nama;
    ws.getCell(`B${rNama}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };
    ws.getCell(`B${rNama}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`${rightStartL}${rNama}:${lastColL}${rNama}`);
    ws.getCell(`${rightStartL}${rNama}`).value = cfg.pembantuNama;
    ws.getCell(`${rightStartL}${rNama}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };
    ws.getCell(`${rightStartL}${rNama}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`B${rNip}:D${rNip}`);
    ws.getCell(`B${rNip}`).value = `NIP. ${cfg.pihak1Nip}`;
    ws.getCell(`B${rNip}`).font = { name: 'Arial Narrow', size: 10 };
    ws.getCell(`B${rNip}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`${rightStartL}${rNip}:${lastColL}${rNip}`);
    ws.getCell(`${rightStartL}${rNip}`).value = `NIP. ${cfg.pembantuNip}`;
    ws.getCell(`${rightStartL}${rNip}`).font = { name: 'Arial Narrow', size: 10 };
    ws.getCell(`${rightStartL}${rNip}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`A${rMengetahui}:${lastColL}${rMengetahui}`);
    ws.getCell(`A${rMengetahui}`).value = 'MENGETAHUI';
    ws.getCell(`A${rMengetahui}`).font = { name: 'Calibri', size: 10 };
    ws.getCell(`A${rMengetahui}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`A${rJabKepala}:${lastColL}${rJabKepala}`);
    ws.getCell(`A${rJabKepala}`).value = cfg.pihak2JabatanLampiran;
    ws.getCell(`A${rJabKepala}`).font = { name: 'Arial Narrow', size: 10 };
    ws.getCell(`A${rJabKepala}`).alignment = { horizontal: 'center' };

    ws.getRow(rJabKepala + 1).height = 15;
    ws.getRow(rJabKepala + 2).height = 15;
    ws.getRow(rJabKepala + 3).height = 15;

    ws.mergeCells(`A${rNamaKepala}:${lastColL}${rNamaKepala}`);
    ws.getCell(`A${rNamaKepala}`).value = cfg.pihak2Nama;
    ws.getCell(`A${rNamaKepala}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };
    ws.getCell(`A${rNamaKepala}`).alignment = { horizontal: 'center' };

    ws.mergeCells(`A${rNipKepala}:${lastColL}${rNipKepala}`);
    ws.getCell(`A${rNipKepala}`).value = `NIP. ${cfg.pihak2Nip}`;
    ws.getCell(`A${rNipKepala}`).font = { name: 'Arial Narrow', size: 10 };
    ws.getCell(`A${rNipKepala}`).alignment = { horizontal: 'center' };
  }

  function writeKartuSheet(wb, sheetName, logoId, card, period, cfg) {
    const ws = wb.addWorksheet(sheetName, {
      pageSetup: {
        paperSize: 9,
        orientation: 'landscape',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        margins: { left: 0.4, right: 0.4, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.2 }
      }
    });

    ws.columns = [
      { width: 5 },  // A: NO
      { width: 13 }, // B: TANGGAL
      { width: 18 }, // C: NO. BUKTI
      { width: 40 }, // D: URAIAN
      { width: 10 }, // E: MASUK
      { width: 10 }, // F: KELUAR
      { width: 11 }, // G: SISA
      { width: 14 }, // H: HARGA/UNIT
      { width: 17 }  // I: NILAI SALDO
    ];

    addKopSuratExcel(ws, logoId, cfg, 9);

    ws.mergeCells('A8:I8');
    ws.getCell('A8').value = 'KARTU PERSEDIAAN BARANG (28.b)';
    ws.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };
    ws.getRow(8).height = 20;

    ws.mergeCells('A9:I9');
    ws.getCell('A9').value = `Periode : ${period.label}`;
    ws.getCell('A9').font = { name: 'Arial', size: 10, italic: true };
    ws.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';
    const qtyDashFmt = '#,##0;-#,##0;"-"';
    const qtyZeroFmt = '#,##0';

    // Identitas Barang (Rows 11-13)
    const metaRows = [
      { r: 11, lLabel: 'Nama Barang', lVal: `: ${card.brg.nama_barang}`, rLabel: 'Satuan', rVal: `: ${card.brg.satuan || '-'}` },
      { r: 12, lLabel: 'Kode NUSP', lVal: `: ${card.brg.kode_sku || '-'}`, rLabel: 'Lokasi Rak', rVal: `: ${card.brg.lokasi_rak || '-'}` },
      { r: 13, lLabel: 'Kategori / Jenis', lVal: `: ${card.brg.kategori || '-'}`, rLabel: 'Harga Satuan', rVal: card.hargaSatuan, isNum: true }
    ];
    for (const m of metaRows) {
      ws.mergeCells(`A${m.r}:B${m.r}`);
      ws.mergeCells(`C${m.r}:E${m.r}`);
      ws.mergeCells(`F${m.r}:G${m.r}`);
      ws.mergeCells(`H${m.r}:I${m.r}`);
      ws.getCell(`A${m.r}`).value = m.lLabel;
      ws.getCell(`A${m.r}`).font = { name: 'Calibri', size: 10, bold: true };
      ws.getCell(`C${m.r}`).value = m.lVal;
      ws.getCell(`C${m.r}`).font = { name: 'Calibri', size: 10 };
      ws.getCell(`F${m.r}`).value = m.rLabel;
      ws.getCell(`F${m.r}`).font = { name: 'Calibri', size: 10, bold: true };
      const rv = ws.getCell(`H${m.r}`);
      rv.value = m.rVal;
      rv.font = { name: 'Calibri', size: 10 };
      if (m.isNum) {
        rv.numFmt = accountingFmt;
        rv.alignment = { horizontal: 'left' };
      }
      ws.getRow(m.r).height = 17;
    }

    // Header Tabel (Rows 15-16 merged + Row 17 nomor kolom)
    const headers = ['NO', 'TANGGAL', 'NO. BUKTI / BON', 'URAIAN / KETERANGAN', 'MASUK', 'KELUAR', 'SISA', 'HARGA/UNIT', 'NILAI SALDO (Rp)'];
    ws.getRow(15).height = 16;
    ws.getRow(16).height = 16;
    ws.getRow(17).height = 15;

    for (let c = 1; c <= 9; c++) {
      const colL = String.fromCharCode(64 + c);
      ws.mergeCells(`${colL}15:${colL}16`);
      const hCell = ws.getCell(15, c);
      hCell.value = headers[c - 1];
      hCell.font = { name: 'Calibri', size: 10, bold: true };
      hCell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      hCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };

      const leftB = c === 1 ? { style: 'medium' } : { style: 'thin' };
      const rightB = c === 9 ? { style: 'medium' } : { style: 'thin' };
      ws.getCell(15, c).border = { top: { style: 'medium' }, left: leftB, right: rightB };
      ws.getCell(16, c).border = { bottom: { style: 'medium' }, left: leftB, right: rightB };

      const numCell = ws.getCell(17, c);
      numCell.value = c;
      numCell.font = { name: 'Calibri', size: 9, bold: true };
      numCell.alignment = { horizontal: 'center', vertical: 'middle' };
      numCell.border = { top: { style: 'medium' }, bottom: { style: 'medium' }, left: leftB, right: rightB };
    }

    // Baris 18: Saldo Awal Periode
    const rSaldoAwal = 18;
    ws.getRow(rSaldoAwal).height = 18;
    ws.getCell(rSaldoAwal, 1).value = '-';
    ws.getCell(rSaldoAwal, 2).value = period.from ? formatTanggalPendek(period.from) : '-';
    ws.getCell(rSaldoAwal, 3).value = '-';
    ws.getCell(rSaldoAwal, 4).value = 'Saldo Awal Periode';
    ws.getCell(rSaldoAwal, 5).value = 0;
    ws.getCell(rSaldoAwal, 6).value = 0;
    ws.getCell(rSaldoAwal, 7).value = card.saldoAwal;
    ws.getCell(rSaldoAwal, 8).value = card.hargaSatuan;
    ws.getCell(rSaldoAwal, 9).value = { formula: `G${rSaldoAwal}*H${rSaldoAwal}`, result: card.nilaiAwal };

    ws.getCell(rSaldoAwal, 1).alignment = { horizontal: 'center', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 2).alignment = { horizontal: 'center', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 3).alignment = { horizontal: 'center', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 4).alignment = { horizontal: 'left', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 5).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 6).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 7).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 8).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 9).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rSaldoAwal, 5).numFmt = qtyDashFmt;
    ws.getCell(rSaldoAwal, 6).numFmt = qtyDashFmt;
    ws.getCell(rSaldoAwal, 7).numFmt = qtyZeroFmt;
    ws.getCell(rSaldoAwal, 8).numFmt = accountingFmt;
    ws.getCell(rSaldoAwal, 9).numFmt = accountingFmt;

    for (let c = 1; c <= 9; c++) {
      const cell = ws.getCell(rSaldoAwal, c);
      cell.font = { name: 'Calibri', size: 10, italic: true, bold: c === 7 };
      cell.border = {
        top: { style: 'medium' },
        bottom: card.rows.length === 0 ? { style: 'medium' } : { style: 'dotted' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 9 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    // Baris transaksi (mulai Row 19)
    let rLast = rSaldoAwal;
    card.rows.forEach((txRow, idx) => {
      const r = 19 + idx;
      rLast = r;
      const isLast = idx === card.rows.length - 1;
      ws.getRow(r).height = 18;

      ws.getCell(r, 1).value = idx + 1;
      ws.getCell(r, 2).value = txRow.tanggalTampil;
      ws.getCell(r, 3).value = txRow.noBukti;
      ws.getCell(r, 4).value = txRow.uraian;
      ws.getCell(r, 5).value = txRow.masuk;
      ws.getCell(r, 6).value = txRow.keluar;
      ws.getCell(r, 7).value = { formula: `G${r - 1}+E${r}-F${r}`, result: txRow.saldo };
      ws.getCell(r, 8).value = txRow.harga;
      ws.getCell(r, 9).value = { formula: `G${r}*H${r}`, result: txRow.nilaiSaldo };

      ws.getCell(r, 1).alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getCell(r, 2).alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getCell(r, 3).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
      ws.getCell(r, 4).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
      ws.getCell(r, 5).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 6).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 7).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 8).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 9).alignment = { horizontal: 'right', vertical: 'middle' };

      ws.getCell(r, 5).numFmt = qtyDashFmt;
      ws.getCell(r, 6).numFmt = qtyDashFmt;
      ws.getCell(r, 7).numFmt = qtyZeroFmt;
      ws.getCell(r, 8).numFmt = accountingFmt;
      ws.getCell(r, 9).numFmt = accountingFmt;

      for (let c = 1; c <= 9; c++) {
        const cell = ws.getCell(r, c);
        cell.font = { name: 'Calibri', size: 10, bold: c === 7 };
        cell.border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 9 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    // Baris Total / Saldo Akhir
    const rTot = rLast + 1;
    ws.getRow(rTot).height = 20;
    ws.mergeCells(`A${rTot}:D${rTot}`);
    ws.getCell(rTot, 1).value = 'JUMLAH / SALDO AKHIR PERIODE';
    ws.getCell(rTot, 1).alignment = { horizontal: 'left', vertical: 'middle' };

    ws.getCell(rTot, 5).value =
      card.rows.length > 0 ? { formula: `SUM(E19:E${rLast})`, result: card.totalMasuk } : 0;
    ws.getCell(rTot, 6).value =
      card.rows.length > 0 ? { formula: `SUM(F19:F${rLast})`, result: card.totalKeluar } : 0;
    ws.getCell(rTot, 7).value = { formula: `G${rLast}`, result: card.saldoAkhir };
    ws.getCell(rTot, 8).value = '';
    ws.getCell(rTot, 9).value = { formula: `I${rLast}`, result: card.nilaiAkhir };

    ws.getCell(rTot, 5).numFmt = qtyDashFmt;
    ws.getCell(rTot, 6).numFmt = qtyDashFmt;
    ws.getCell(rTot, 7).numFmt = qtyZeroFmt;
    ws.getCell(rTot, 9).numFmt = accountingFmt;
    ws.getCell(rTot, 5).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rTot, 6).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rTot, 7).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rTot, 9).alignment = { horizontal: 'right', vertical: 'middle' };

    for (let c = 1; c <= 9; c++) {
      const cell = ws.getCell(rTot, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 9 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    addSignatureBlockExcel(ws, rTot + 2, 9, 7, cfg, period.tglCetakUpper);
  }

  function writeRekapSheet(wb, logoId, cards, totals, period, cfg) {
    const ws = wb.addWorksheet('Rekap Buku 28.b', {
      pageSetup: {
        paperSize: 9,
        orientation: 'landscape',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        margins: { left: 0.4, right: 0.4, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.2 }
      }
    });

    ws.columns = [
      { width: 5 },  // A: NO
      { width: 22 }, // B: KODE NUSP
      { width: 38 }, // C: URAIAN
      { width: 10 }, // D: SATUAN
      { width: 11 }, // E: SALDO AWAL
      { width: 10 }, // F: MASUK
      { width: 10 }, // G: KELUAR
      { width: 11 }, // H: SALDO AKHIR
      { width: 14 }, // I: HARGA/UNIT
      { width: 17 }  // J: NILAI PERSEDIAAN
    ];

    addKopSuratExcel(ws, logoId, cfg, 10);

    ws.mergeCells('A8:J8');
    ws.getCell('A8').value = 'BUKU PERSEDIAAN BARANG (REKAP 28.b)';
    ws.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };
    ws.getRow(8).height = 20;

    ws.mergeCells('A9:J9');
    ws.getCell('A9').value = `Periode : ${period.label}`;
    ws.getCell('A9').font = { name: 'Arial', size: 10, italic: true };
    ws.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    const headers = ['NO', 'KODE NUSP', 'URAIAN / NAMA BARANG', 'SATUAN', 'SALDO AWAL', 'MASUK', 'KELUAR', 'SALDO AKHIR', 'HARGA/UNIT', 'NILAI PERSEDIAAN'];
    ws.getRow(11).height = 16;
    ws.getRow(12).height = 16;
    ws.getRow(13).height = 15;

    for (let c = 1; c <= 10; c++) {
      const colL = String.fromCharCode(64 + c);
      ws.mergeCells(`${colL}11:${colL}12`);
      const hCell = ws.getCell(11, c);
      hCell.value = headers[c - 1];
      hCell.font = { name: 'Calibri', size: 10, bold: true };
      hCell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      hCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };

      const leftB = c === 1 ? { style: 'medium' } : { style: 'thin' };
      const rightB = c === 10 ? { style: 'medium' } : { style: 'thin' };
      ws.getCell(11, c).border = { top: { style: 'medium' }, left: leftB, right: rightB };
      ws.getCell(12, c).border = { bottom: { style: 'medium' }, left: leftB, right: rightB };

      const numCell = ws.getCell(13, c);
      numCell.value = c;
      numCell.font = { name: 'Calibri', size: 9, bold: true };
      numCell.alignment = { horizontal: 'center', vertical: 'middle' };
      numCell.border = { top: { style: 'medium' }, bottom: { style: 'medium' }, left: leftB, right: rightB };
    }

    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';
    const qtyDashFmt = '#,##0;-#,##0;"-"';
    const qtyZeroFmt = '#,##0';

    const startRow = 14;
    let rLast = startRow;

    if (cards.length === 0) {
      ws.getRow(startRow).height = 18;
      ws.mergeCells(`A${startRow}:J${startRow}`);
      ws.getCell(startRow, 1).value = 'Tidak ada data barang pada periode ini.';
      ws.getCell(startRow, 1).alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getCell(startRow, 1).font = { name: 'Calibri', size: 10, italic: true };
      for (let c = 1; c <= 10; c++) {
        ws.getCell(startRow, c).border = {
          top: { style: 'medium' },
          bottom: { style: 'medium' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 10 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    } else {
      cards.forEach((card, idx) => {
        const r = startRow + idx;
        rLast = r;
        const isFirst = idx === 0;
        const isLast = idx === cards.length - 1;
        ws.getRow(r).height = 18;

        ws.getCell(r, 1).value = idx + 1;
        ws.getCell(r, 2).value = card.brg.kode_sku || '';
        ws.getCell(r, 3).value = card.brg.nama_barang || '';
        ws.getCell(r, 4).value = (card.brg.satuan || '').toLowerCase();
        ws.getCell(r, 5).value = card.saldoAwal;
        ws.getCell(r, 6).value = card.totalMasuk;
        ws.getCell(r, 7).value = card.totalKeluar;
        ws.getCell(r, 8).value = { formula: `E${r}+F${r}-G${r}`, result: card.saldoAkhir };
        ws.getCell(r, 9).value = card.hargaSatuan;
        ws.getCell(r, 10).value = { formula: `H${r}*I${r}`, result: card.nilaiAkhir };

        ws.getCell(r, 1).alignment = { horizontal: 'center', vertical: 'middle' };
        ws.getCell(r, 2).alignment = { horizontal: 'left', vertical: 'middle' };
        ws.getCell(r, 3).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
        ws.getCell(r, 4).alignment = { horizontal: 'center', vertical: 'middle' };
        ws.getCell(r, 5).alignment = { horizontal: 'right', vertical: 'middle' };
        ws.getCell(r, 6).alignment = { horizontal: 'right', vertical: 'middle' };
        ws.getCell(r, 7).alignment = { horizontal: 'right', vertical: 'middle' };
        ws.getCell(r, 8).alignment = { horizontal: 'right', vertical: 'middle' };
        ws.getCell(r, 9).alignment = { horizontal: 'right', vertical: 'middle' };
        ws.getCell(r, 10).alignment = { horizontal: 'right', vertical: 'middle' };

        ws.getCell(r, 5).numFmt = qtyZeroFmt;
        ws.getCell(r, 6).numFmt = qtyDashFmt;
        ws.getCell(r, 7).numFmt = qtyDashFmt;
        ws.getCell(r, 8).numFmt = qtyZeroFmt;
        ws.getCell(r, 9).numFmt = accountingFmt;
        ws.getCell(r, 10).numFmt = accountingFmt;

        for (let c = 1; c <= 10; c++) {
          const cell = ws.getCell(r, c);
          cell.font = { name: 'Calibri', size: 10, bold: c === 8 };
          cell.border = {
            top: isFirst ? { style: 'medium' } : { style: 'dotted' },
            bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
            left: c === 1 ? { style: 'medium' } : { style: 'thin' },
            right: c === 10 ? { style: 'medium' } : { style: 'thin' }
          };
        }
      });
    }

    const rTot = rLast + 1;
    ws.getRow(rTot).height = 20;
    ws.mergeCells(`A${rTot}:D${rTot}`);
    ws.getCell(rTot, 1).value = 'JUMLAH TOTAL PERSEDIAAN';
    ws.getCell(rTot, 1).alignment = { horizontal: 'left', vertical: 'middle' };

    ws.getCell(rTot, 5).value = cards.length > 0 ? { formula: `SUM(E${startRow}:E${rLast})`, result: totals.saldoAwal } : 0;
    ws.getCell(rTot, 6).value = cards.length > 0 ? { formula: `SUM(F${startRow}:F${rLast})`, result: totals.masuk } : 0;
    ws.getCell(rTot, 7).value = cards.length > 0 ? { formula: `SUM(G${startRow}:G${rLast})`, result: totals.keluar } : 0;
    ws.getCell(rTot, 8).value = cards.length > 0 ? { formula: `SUM(H${startRow}:H${rLast})`, result: totals.saldoAkhir } : 0;
    ws.getCell(rTot, 9).value = '';
    ws.getCell(rTot, 10).value = cards.length > 0 ? { formula: `SUM(J${startRow}:J${rLast})`, result: totals.nilaiAkhir } : 0;

    ws.getCell(rTot, 5).numFmt = qtyZeroFmt;
    ws.getCell(rTot, 6).numFmt = qtyDashFmt;
    ws.getCell(rTot, 7).numFmt = qtyDashFmt;
    ws.getCell(rTot, 8).numFmt = qtyZeroFmt;
    ws.getCell(rTot, 10).numFmt = accountingFmt;
    ws.getCell(rTot, 5).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rTot, 6).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rTot, 7).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rTot, 8).alignment = { horizontal: 'right', vertical: 'middle' };
    ws.getCell(rTot, 10).alignment = { horizontal: 'right', vertical: 'middle' };

    for (let c = 1; c <= 10; c++) {
      const cell = ws.getCell(rTot, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 10 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    addSignatureBlockExcel(ws, rTot + 2, 10, 8, cfg, period.tglCetakUpper);
  }

  async function downloadExcel() {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library ExcelJS belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const items = getActiveBarang();
    if (items.length === 0) {
      DB.toast('Belum ada data barang untuk diekspor.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const period = getCurrentPeriodInfo();
    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    wb.created = new Date();

    const logoId = wb.addImage({
      base64: LOGO_SALATIGA_B64,
      extension: 'png'
    });

    const usedNames = new Set();
    let filename = '';
    let sheetCount = 1;

    if (activeMode === 'KARTU') {
      const brg = items.find((b) => b.id === selectedBarangId) || items[0];
      const card = buildKartuBarang(brg, period.from, period.to);
      const sName = makeSafeSheetName(usedNames, 'Kartu', brg.nama_barang);
      writeKartuSheet(wb, sName, logoId, card, period, cfg);

      const safeFile = String(brg.nama_barang || 'Barang')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 36);
      filename = `KARTU-STOK-${safeFile}-${period.tglCetak}.xlsx`;
    } else {
      const hideEmpty = document.getElementById('ks-hide-empty')?.checked ?? false;
      const includeSheets = document.getElementById('ks-include-sheets')?.checked ?? true;
      const { cards, totals } = buildBukuPersediaan(period.from, period.to, hideEmpty);

      usedNames.add('rekap buku 28.b');
      writeRekapSheet(wb, logoId, cards, totals, period, cfg);

      if (includeSheets) {
        cards.forEach((card, idx) => {
          const sName = makeSafeSheetName(usedNames, String(idx + 1), card.brg.nama_barang);
          writeKartuSheet(wb, sName, logoId, card, period, cfg);
          sheetCount++;
        });
      }
      filename = `BUKU-PERSEDIAAN-28b-${period.tglCetak}.xlsx`;
    }

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);

    DB.toast(`File ${filename} berhasil diunduh (${sheetCount} sheet).`);
  }

  // ==================== CETAK / SIMPAN PDF ====================

  function buildKopSuratHtml(cfg) {
    return `
      <div style="display:flex;align-items:center;gap:14px;border-bottom:4px double #000;padding-bottom:8px;margin-bottom:14px;">
        <img src="data:image/png;base64,${LOGO_SALATIGA_B64}" alt="Logo Pemkot Salatiga" style="width:84px;height:120px;object-fit:contain;flex-shrink:0;margin-top:-7px;" />
        <div style="flex:1;text-align:center;font-family:Arial,sans-serif;line-height:1.35;">
          <div style="font-size:12pt;letter-spacing:0.8px;">${DB.esc(cfg.pemda)}</div>
          <div style="font-size:15pt;font-weight:bold;">${DB.esc(cfg.instansiHeader)}</div>
          <div style="font-size:9pt;">${DB.esc(cfg.alamat)}</div>
          <div style="font-size:9pt;">${DB.esc(cfg.kontak)}</div>
          <div style="font-size:9pt;">${DB.esc(cfg.emailKop)}</div>
        </div>
      </div>
    `;
  }

  function buildSignatureHtml(cfg, tglCetakUpper) {
    return `
      <table style="width:100%;text-align:center;font-size:9pt;margin-top:14px;page-break-inside:avoid;">
        <tr>
          <td style="width:50%;"></td>
          <td style="width:50%;">${DB.esc(cfg.kota)},  ${DB.esc(tglCetakUpper)}</td>
        </tr>
        <tr>
          <td style="vertical-align:top;padding-top:2px;">
            <div>PENGURUS BARANG PENGGUNA</div>
            <div style="height:50px;"></div>
            <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak1Nama)}</div>
            <div>NIP. ${DB.esc(cfg.pihak1Nip)}</div>
          </td>
          <td style="vertical-align:top;padding-top:2px;">
            <div>PEMBANTU PENGURUS BARANG PENGGUNA</div>
            <div style="height:50px;"></div>
            <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pembantuNama)}</div>
            <div>NIP. ${DB.esc(cfg.pembantuNip)}</div>
          </td>
        </tr>
        <tr>
          <td colspan="2" style="padding-top:10px;">
            <div>MENGETAHUI</div>
            <div>${DB.esc(cfg.pihak2JabatanLampiran)}</div>
            <div style="height:50px;"></div>
            <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak2Nama)}</div>
            <div>NIP. ${DB.esc(cfg.pihak2Nip)}</div>
          </td>
        </tr>
      </table>
    `;
  }

  function buildKartuPageHtml(card, period, cfg, isLast) {
    const rowsHtml = card.rows
      .map(
        (r, idx) => `
        <tr>
          <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${idx + 1}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:center;white-space:nowrap;">${DB.esc(r.tanggalTampil)}</td>
          <td style="border:1px solid #000;padding:3px 5px;font-family:monospace;font-size:8pt;">${DB.esc(r.noBukti)}</td>
          <td style="border:1px solid #000;padding:3px 5px;">${DB.esc(r.uraian)}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.masuk > 0 ? r.masuk.toLocaleString('id-ID') : '-'}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.keluar > 0 ? r.keluar.toLocaleString('id-ID') : '-'}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;font-weight:bold;">${r.saldo.toLocaleString('id-ID')}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.harga === 0 ? '-' : r.harga.toLocaleString('id-ID')}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.nilaiSaldo === 0 ? '-' : r.nilaiSaldo.toLocaleString('id-ID')}</td>
        </tr>`
      )
      .join('');

    return `
      <div style="font-family:Arial,sans-serif;font-size:9pt;color:#000;${isLast ? '' : 'page-break-after:always;'}">
        ${buildKopSuratHtml(cfg)}

        <div style="text-align:center;margin-bottom:10px;">
          <div style="font-size:12pt;font-weight:bold;text-decoration:underline;">KARTU PERSEDIAAN BARANG (28.b)</div>
          <div style="font-size:9pt;font-style:italic;">Periode : ${DB.esc(period.label)}</div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:9pt;margin-bottom:8px;">
          <tr>
            <td style="width:110px;font-weight:bold;">Nama Barang</td>
            <td style="width:45%;">: ${DB.esc(card.brg.nama_barang)}</td>
            <td style="width:95px;font-weight:bold;">Satuan</td>
            <td>: ${DB.esc(card.brg.satuan || '-')}</td>
          </tr>
          <tr>
            <td style="font-weight:bold;">Kode NUSP</td>
            <td style="font-family:monospace;">: ${DB.esc(card.brg.kode_sku || '-')}</td>
            <td style="font-weight:bold;">Lokasi Rak</td>
            <td>: ${DB.esc(card.brg.lokasi_rak || '-')}</td>
          </tr>
          <tr>
            <td style="font-weight:bold;">Kategori / Jenis</td>
            <td>: ${DB.esc(card.brg.kategori || '-')}</td>
            <td style="font-weight:bold;">Harga Satuan</td>
            <td>: ${DB.formatRupiah(card.hargaSatuan)}</td>
          </tr>
        </table>

        <table style="width:100%;border-collapse:collapse;font-size:8.5pt;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1.5px solid #000;padding:4px;width:28px;">NO</th>
              <th style="border:1.5px solid #000;padding:4px;width:68px;">TANGGAL</th>
              <th style="border:1.5px solid #000;padding:4px;width:96px;">NO. BUKTI</th>
              <th style="border:1.5px solid #000;padding:4px;">URAIAN / KETERANGAN</th>
              <th style="border:1.5px solid #000;padding:4px;width:48px;">MASUK</th>
              <th style="border:1.5px solid #000;padding:4px;width:48px;">KELUAR</th>
              <th style="border:1.5px solid #000;padding:4px;width:48px;">SISA</th>
              <th style="border:1.5px solid #000;padding:4px;width:72px;">HARGA/UNIT</th>
              <th style="border:1.5px solid #000;padding:4px;width:84px;">NILAI SALDO</th>
            </tr>
            <tr style="font-size:7.5pt;">
              <th style="border:1.5px solid #000;padding:2px;">1</th>
              <th style="border:1.5px solid #000;padding:2px;">2</th>
              <th style="border:1.5px solid #000;padding:2px;">3</th>
              <th style="border:1.5px solid #000;padding:2px;">4</th>
              <th style="border:1.5px solid #000;padding:2px;">5</th>
              <th style="border:1.5px solid #000;padding:2px;">6</th>
              <th style="border:1.5px solid #000;padding:2px;">7</th>
              <th style="border:1.5px solid #000;padding:2px;">8</th>
              <th style="border:1.5px solid #000;padding:2px;">9</th>
            </tr>
          </thead>
          <tbody>
            <tr style="font-style:italic;">
              <td style="border:1px solid #000;padding:3px 5px;text-align:center;">-</td>
              <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${period.from ? DB.esc(formatTanggalPendek(period.from)) : '-'}</td>
              <td style="border:1px solid #000;padding:3px 5px;text-align:center;">-</td>
              <td style="border:1px solid #000;padding:3px 5px;">Saldo Awal Periode</td>
              <td style="border:1px solid #000;padding:3px 5px;text-align:right;">-</td>
              <td style="border:1px solid #000;padding:3px 5px;text-align:right;">-</td>
              <td style="border:1px solid #000;padding:3px 5px;text-align:right;font-weight:bold;">${card.saldoAwal.toLocaleString('id-ID')}</td>
              <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${card.hargaSatuan === 0 ? '-' : card.hargaSatuan.toLocaleString('id-ID')}</td>
              <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${card.nilaiAwal === 0 ? '-' : card.nilaiAwal.toLocaleString('id-ID')}</td>
            </tr>
            ${rowsHtml}
            <tr style="font-weight:bold;font-style:italic;background:#f8fafc;">
              <td colspan="4" style="border:1.5px solid #000;padding:4px 6px;">JUMLAH / SALDO AKHIR PERIODE</td>
              <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${card.totalMasuk > 0 ? card.totalMasuk.toLocaleString('id-ID') : '-'}</td>
              <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${card.totalKeluar > 0 ? card.totalKeluar.toLocaleString('id-ID') : '-'}</td>
              <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${card.saldoAkhir.toLocaleString('id-ID')}</td>
              <td style="border:1.5px solid #000;padding:4px 5px;"></td>
              <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${card.nilaiAkhir === 0 ? '-' : card.nilaiAkhir.toLocaleString('id-ID')}</td>
            </tr>
          </tbody>
        </table>

        ${buildSignatureHtml(cfg, period.tglCetakUpper)}
      </div>
    `;
  }

  function printReport() {
    const items = getActiveBarang();
    if (items.length === 0) {
      DB.toast('Belum ada data barang untuk dicetak.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const period = getCurrentPeriodInfo();
    let html = '';

    if (activeMode === 'KARTU') {
      const brg = items.find((b) => b.id === selectedBarangId) || items[0];
      const card = buildKartuBarang(brg, period.from, period.to);
      html = buildKartuPageHtml(card, period, cfg, true);
    } else {
      const hideEmpty = document.getElementById('ks-hide-empty')?.checked ?? false;
      const includeSheets = document.getElementById('ks-include-sheets')?.checked ?? true;
      const { cards, totals } = buildBukuPersediaan(period.from, period.to, hideEmpty);

      const rekapRows = cards
        .map(
          (c, idx) => `
          <tr>
            <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${idx + 1}</td>
            <td style="border:1px solid #000;padding:3px 5px;font-family:monospace;font-size:8pt;">${DB.esc(c.brg.kode_sku || '-')}</td>
            <td style="border:1px solid #000;padding:3px 5px;">${DB.esc(c.brg.nama_barang)}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${DB.esc((c.brg.satuan || '-').toLowerCase())}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${c.saldoAwal.toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${c.totalMasuk > 0 ? c.totalMasuk.toLocaleString('id-ID') : '-'}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${c.totalKeluar > 0 ? c.totalKeluar.toLocaleString('id-ID') : '-'}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;font-weight:bold;">${c.saldoAkhir.toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${c.hargaSatuan === 0 ? '-' : c.hargaSatuan.toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${c.nilaiAkhir === 0 ? '-' : c.nilaiAkhir.toLocaleString('id-ID')}</td>
          </tr>`
        )
        .join('');

      const rekapHtml = `
        <div style="font-family:Arial,sans-serif;font-size:9pt;color:#000;${includeSheets && cards.length > 0 ? 'page-break-after:always;' : ''}">
          ${buildKopSuratHtml(cfg)}

          <div style="text-align:center;margin-bottom:10px;">
            <div style="font-size:12pt;font-weight:bold;text-decoration:underline;">BUKU PERSEDIAAN BARANG (REKAP 28.b)</div>
            <div style="font-size:9pt;font-style:italic;">Periode : ${DB.esc(period.label)}</div>
          </div>

          <table style="width:100%;border-collapse:collapse;font-size:8.5pt;">
            <thead>
              <tr style="background:#f1f5f9;">
                <th style="border:1.5px solid #000;padding:4px;width:28px;">NO</th>
                <th style="border:1.5px solid #000;padding:4px;width:125px;">KODE NUSP</th>
                <th style="border:1.5px solid #000;padding:4px;">URAIAN / NAMA BARANG</th>
                <th style="border:1.5px solid #000;padding:4px;width:54px;">SATUAN</th>
                <th style="border:1.5px solid #000;padding:4px;width:50px;">AWAL</th>
                <th style="border:1.5px solid #000;padding:4px;width:48px;">MASUK</th>
                <th style="border:1.5px solid #000;padding:4px;width:48px;">KELUAR</th>
                <th style="border:1.5px solid #000;padding:4px;width:50px;">AKHIR</th>
                <th style="border:1.5px solid #000;padding:4px;width:72px;">HARGA/UNIT</th>
                <th style="border:1.5px solid #000;padding:4px;width:86px;">NILAI PERSEDIAAN</th>
              </tr>
              <tr style="font-size:7.5pt;">
                <th style="border:1.5px solid #000;padding:2px;">1</th>
                <th style="border:1.5px solid #000;padding:2px;">2</th>
                <th style="border:1.5px solid #000;padding:2px;">3</th>
                <th style="border:1.5px solid #000;padding:2px;">4</th>
                <th style="border:1.5px solid #000;padding:2px;">5</th>
                <th style="border:1.5px solid #000;padding:2px;">6</th>
                <th style="border:1.5px solid #000;padding:2px;">7</th>
                <th style="border:1.5px solid #000;padding:2px;">8</th>
                <th style="border:1.5px solid #000;padding:2px;">9</th>
                <th style="border:1.5px solid #000;padding:2px;">10</th>
              </tr>
            </thead>
            <tbody>
              ${rekapRows}
              <tr style="font-weight:bold;font-style:italic;background:#f8fafc;">
                <td colspan="4" style="border:1.5px solid #000;padding:4px 6px;">JUMLAH TOTAL PERSEDIAAN</td>
                <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${totals.saldoAwal.toLocaleString('id-ID')}</td>
                <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${totals.masuk > 0 ? totals.masuk.toLocaleString('id-ID') : '-'}</td>
                <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${totals.keluar > 0 ? totals.keluar.toLocaleString('id-ID') : '-'}</td>
                <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${totals.saldoAkhir.toLocaleString('id-ID')}</td>
                <td style="border:1.5px solid #000;padding:4px 5px;"></td>
                <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${totals.nilaiAkhir === 0 ? '-' : totals.nilaiAkhir.toLocaleString('id-ID')}</td>
              </tr>
            </tbody>
          </table>

          ${buildSignatureHtml(cfg, period.tglCetakUpper)}
        </div>
      `;

      const detailPages = includeSheets
        ? cards.map((card, idx) => buildKartuPageHtml(card, period, cfg, idx === cards.length - 1)).join('')
        : '';

      html = rekapHtml + detailPages;
    }

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = html;

    closeModal();
    setTimeout(() => window.print(), 180);
  }

  window.KartuStok = {
    openModal,
    closeModal,
    setMode,
    openBarangCard,
    onPresetChange,
    onDateManualChange,
    onItemSearch,
    onSelectBarang,
    renderPreview,
    downloadExcel,
    printReport
  };

  document.addEventListener('DOMContentLoaded', injectUI);
})();
