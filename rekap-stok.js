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

  // Urutan resmi 18 kelompok Lampiran 13 (sesuai BA STOCK OPNAME 2026.xlsx)
  const LAMPIRAN_DEFS = [
    { sheet: '28.c.1.BBK', jenis: 'BAHAN-BAHAN BANGUNAN DAN KONSTRUKSI', prefixes: ['1.1.7.01.01.01'], keywords: ['bangunan', 'konstruksi'] },
    { sheet: '28.c.2.BKL', jenis: 'BAHAN KIMIA LAINNYA', prefixes: ['1.1.7.01.01.02'], keywords: ['kimia'] },
    { sheet: '28.c.3. BBM', jenis: 'BAHAN BAKAR DAN PELUMAS', prefixes: ['1.1.7.01.01.04'], keywords: ['bahan bakar', 'pelumas', 'bbm', 'oli'] },
    { sheet: '28.c.4.TG', jenis: 'PENGISIAN TABUNG GAS DAPUR DAN AIR MINUM ISI ULANG', prefixes: ['1.1.7.01.01.10'], keywords: ['tabung gas', 'elpiji', 'lpg', 'galon', 'isi ulang'] },
    { sheet: '28.c.5.BL', jenis: 'BAHAN LAINNYA', prefixes: ['1.1.7.01.01.12', '1.1.7.01.01.'], keywords: ['bahan lainnya'] },
    { sheet: '28.c.6.SCAA', jenis: 'SUKU CADANG ALAT ANGKUTAN', prefixes: ['1.1.7.01.02.01'], keywords: ['alat angkutan', 'kendaraan'] },
    { sheet: '28.c.7.SCL', jenis: 'SUKU CADANG LAINNYA', prefixes: ['1.1.7.01.02.'], keywords: ['suku cadang'] },
    { sheet: '28.c.8.ATK', jenis: 'ALAT TULIS KANTOR', prefixes: ['1.1.7.01.03.01'], keywords: ['alat tulis kantor', 'atk'] },
    { sheet: '28.c.9.KC', jenis: 'KERTAS DAN COVER', prefixes: ['1.1.7.01.03.02'], keywords: ['kertas', 'cover', 'amplop'] },
    { sheet: '28.c.10.Cetakan', jenis: 'BARANG CETAKAN', prefixes: ['1.1.7.01.03.03'], keywords: ['cetak', 'cetakan'] },
    { sheet: '28.c.11.Benda Pos', jenis: 'BENDA POS', prefixes: ['1.1.7.01.03.04'], keywords: ['benda pos', 'materai', 'perangko'] },
    { sheet: '28.c.12.Bahan Komputer', jenis: 'BAHAN KOMPUTER', prefixes: ['1.1.7.01.03.06'], keywords: ['komputer', 'tinta', 'toner', 'flash'] },
    { sheet: '28.c.13.Perabot', jenis: 'PERABOT KANTOR', prefixes: ['1.1.7.01.03.07'], keywords: ['perabot', 'kebersihan', 'sapu', 'sabun', 'tisu'] },
    { sheet: '28.c.14.Listrik', jenis: 'ALAT LISTRIK DAN ELEKTRONIK', prefixes: ['1.1.7.01.03.08'], keywords: ['listrik', 'lampu', 'baterai', 'kabel'] },
    { sheet: '28.c.15.SCM', jenis: 'SUVENIR / CENDERA MATA', prefixes: ['1.1.7.01.03.12'], keywords: ['suvenir', 'cendera', 'cinderamata', 'plakat'] },
    { sheet: '28.c.17.BUKKL', jenis: 'ALAT / BAHAN UNTUK KEGIATAN KANTOR LAINNYA', prefixes: ['1.1.7.01.03.'], keywords: ['kegiatan kantor lainnya'] },
    { sheet: '28.c.18.NTR', jenis: 'NATURA', prefixes: ['1.1.7.01.07.01'], keywords: ['natura'] },
    { sheet: '28.c.19.NP', jenis: 'NATURA DAN PAKAN LAINNYA', prefixes: ['1.1.7.01.07.'], keywords: ['natura dan pakan', 'makan minum', 'konsumsi'] }
  ];

  // Urutan pencocokan kata kunci agar 'natura dan pakan' dicek sebelum 'natura'
  const KEYWORD_MATCH_ORDER = [
    ...LAMPIRAN_DEFS.map((_, i) => i).filter((i) => LAMPIRAN_DEFS[i].sheet !== '28.c.18.NTR'),
    LAMPIRAN_DEFS.findIndex((d) => d.sheet === '28.c.18.NTR')
  ];

  const BULAN_PANJANG = [
    'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
    'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
  ];

  let rekapSourceId = 'STOK_SAAT_INI';
  let rekapHideEmpty = false;
  let expandedSheets = new Set();

  let alertTab = 'URGENT'; // 'URGENT' | 'MENIPIS' | 'HABIS' | 'SEMUA'
  let alertSearch = '';
  let isRenderingWidgets = false;

  function getOfficialConfig() {
    const prof = DB.getData().profile || {};
    return { ...DEFAULT_OFFICIAL, ...(prof.baOfficial || {}) };
  }

  function getAlertConfig() {
    const prof = DB.getData().profile || {};
    const saved = prof.stokAlertConfig || {};
    return {
      useDefaultForZero: saved.useDefaultForZero !== undefined ? Boolean(saved.useDefaultForZero) : true,
      defaultMin: Math.max(1, Math.min(9999, Math.floor(Number(saved.defaultMin || 3))))
    };
  }

  function saveAlertConfig(partial) {
    const data = DB.getData();
    data.profile.stokAlertConfig = { ...getAlertConfig(), ...partial };
    DB.saveData();
  }

  function getActiveBarang() {
    return DB.getData()
      .barang.filter((b) => b.is_active !== false)
      .slice()
      .sort((a, b) => String(a.nama_barang || '').localeCompare(String(b.nama_barang || ''), 'id'));
  }

  function formatTanggalUpper(dateInput) {
    const d = dateInput ? new Date(dateInput) : new Date();
    if (isNaN(d.getTime())) return '';
    return `${String(d.getDate()).padStart(2, '0')} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`;
  }

  function toLocalDateStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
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

  // ==================== PENGELOMPOKAN 18 LAMPIRAN 13 ====================

  function matchLampiranIndex(item) {
    const code = String(item.kode || '').trim();
    const text = `${item.kategori || ''} ${item.uraian || ''}`.toLowerCase();

    for (let i = 0; i < LAMPIRAN_DEFS.length; i++) {
      if (LAMPIRAN_DEFS[i].prefixes.some((p) => code.startsWith(p))) {
        return i;
      }
    }

    for (const i of KEYWORD_MATCH_ORDER) {
      if (i >= 0 && LAMPIRAN_DEFS[i].keywords.some((kw) => text.includes(kw))) {
        return i;
      }
    }

    return LAMPIRAN_DEFS.findIndex((d) => d.sheet === '28.c.17.BUKKL');
  }

  function collectItemsBySource(sourceId) {
    const data = DB.getData();

    if (sourceId === 'STOK_SAAT_INI') {
      return {
        label: 'Saldo Persediaan Sistem Saat Ini',
        items: data.barang
          .filter((b) => b.is_active !== false)
          .map((b) => ({
            id: b.id,
            kode: b.kode_sku || '',
            uraian: b.nama_barang || '',
            satuan: (b.satuan || 'Buah').trim(),
            volume: Number(b.stok_saat_ini || 0),
            harga: Number(b.harga_satuan || 0),
            kategori: b.kategori || ''
          }))
      };
    }

    const sesi = data.sesi_opname.find((s) => s.id === sourceId);
    const details = data.detail_opname.filter((d) => d.sesi_opname_id === sourceId);
    return {
      label: sesi ? `Sesi ${sesi.kode_sesi} — ${sesi.judul_sesi} (${sesi.status})` : 'Sesi Opname',
      items: details.map((d) => {
        const master = data.barang.find((b) => b.id === d.barang_id);
        const vol =
          d.stok_fisik !== null && d.stok_fisik !== undefined
            ? Number(d.stok_fisik)
            : Number(d.stok_sistem || 0);
        return {
          id: d.barang_id || '',
          kode: d.kode_sku_snapshot || master?.kode_sku || '',
          uraian: d.nama_barang_snapshot || master?.nama_barang || '',
          satuan: (d.satuan_snapshot || master?.satuan || 'Buah').trim(),
          volume: vol,
          harga: Number(d.harga_satuan_snapshot ?? master?.harga_satuan ?? 0),
          kategori: master?.kategori || ''
        };
      })
    };
  }

  function buildRekap18(sourceId) {
    const src = collectItemsBySource(sourceId);
    const groups = LAMPIRAN_DEFS.map((def) => ({
      ...def,
      items: [],
      itemCount: 0,
      positiveCount: 0,
      totalVolume: 0,
      totalJumlah: 0,
      percent: 0
    }));

    for (const item of src.items) {
      const idx = matchLampiranIndex(item);
      const target = groups[idx >= 0 ? idx : 15];
      const vol = Number(item.volume || 0);
      const jumlah = vol * Number(item.harga || 0);
      target.items.push({ ...item, jumlah });
      target.itemCount += 1;
      if (vol > 0) target.positiveCount += 1;
      target.totalVolume += vol;
      target.totalJumlah += jumlah;
    }

    const totalItems = groups.reduce((s, g) => s + g.itemCount, 0);
    const totalPositiveItems = groups.reduce((s, g) => s + g.positiveCount, 0);
    const totalVolume = groups.reduce((s, g) => s + g.totalVolume, 0);
    const grandTotal = groups.reduce((s, g) => s + g.totalJumlah, 0);
    const activeGroupsCount = groups.filter((g) => g.itemCount > 0).length;
    const valuedGroupsCount = groups.filter((g) => g.totalJumlah > 0).length;

    groups.forEach((g) => {
      g.percent = grandTotal > 0 ? (g.totalJumlah / grandTotal) * 100 : 0;
    });

    return {
      sourceLabel: src.label,
      groups,
      totalItems,
      totalPositiveItems,
      totalVolume,
      grandTotal,
      activeGroupsCount,
      valuedGroupsCount
    };
  }

  // ==================== ANALISIS STOK MENIPIS & HABIS ====================

  function evaluateStockAlerts() {
    const cfg = getAlertConfig();
    const list = getActiveBarang().map((b) => {
      const stok = Number(b.stok_saat_ini || 0);
      const ownMin = Math.max(0, Number(b.stok_minimal || 0));
      const usesDefault = ownMin === 0 && cfg.useDefaultForZero;
      const effectiveMin = ownMin > 0 ? ownMin : usesDefault ? cfg.defaultMin : 0;
      const harga = Number(b.harga_satuan || 0);

      let status = 'AMAN';
      if (stok <= 0) status = 'HABIS';
      else if (effectiveMin > 0 && stok <= effectiveMin) status = 'MENIPIS';

      const targetStok = effectiveMin > 0 ? effectiveMin * 2 : Math.max(cfg.defaultMin, 5);
      const usulanBeli = status === 'AMAN' ? 0 : Math.max(1, targetStok - Math.max(0, stok));

      return {
        brg: b,
        stok,
        ownMin,
        effectiveMin,
        usesDefault,
        harga,
        status,
        usulanBeli,
        estimasiBiaya: usulanBeli * harga
      };
    });

    const habis = list.filter((x) => x.status === 'HABIS');
    const menipis = list.filter((x) => x.status === 'MENIPIS');
    const aman = list.filter((x) => x.status === 'AMAN');
    const urgent = [...menipis, ...habis].sort((a, b) => {
      // Utamakan barang Menipis dulu (stok > 0 tapi mepet), lalu Habis; atau urut stok terkecil
      if (a.status !== b.status) return a.status === 'MENIPIS' ? -1 : 1;
      return a.stok - b.stok || String(a.brg.nama_barang).localeCompare(String(b.brg.nama_barang), 'id');
    });

    return { cfg, all: list, habis, menipis, aman, urgent };
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Area Rekap & Peringatan Stok Menipis di Dashboard
    const pageDash = document.getElementById('page-dashboard');
    if (pageDash && !document.getElementById('rekap-dashboard-section')) {
      const section = document.createElement('div');
      section.id = 'rekap-dashboard-section';
      section.className = 'mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4';
      section.innerHTML = `
        <div id="dash-card-stok-alert" class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 md:p-5 flex flex-col gap-3"></div>
        <div id="dash-card-rekap-18" class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 md:p-5 flex flex-col gap-3"></div>
      `;
      pageDash.appendChild(section);
    }

    // 2. Tombol Stok Menipis di toolbar Master Barang
    const addBrgBtn = document.querySelector('#page-barang button[onclick*="openBarangModal"]');
    if (addBrgBtn && !document.getElementById('btn-barang-stok-menipis')) {
      if (addBrgBtn.parentElement) addBrgBtn.parentElement.classList.add('flex-wrap');
      const btn = document.createElement('button');
      btn.id = 'btn-barang-stok-menipis';
      btn.type = 'button';
      btn.onclick = () => window.RekapStok.openAlertModal('URGENT');
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium rounded-lg';
      btn.innerHTML =
        '<i data-lucide="alert-triangle" class="w-4 h-4"></i> Stok Menipis <span id="badge-barang-alert" class="ml-0.5 px-1.5 py-0.2 rounded-full bg-white/25 text-[11px] font-bold">0</span>';
      addBrgBtn.parentElement?.insertBefore(btn, addBrgBtn);
    }

    // 3. Tombol Rekap 18 Kelompok di halaman Stock Opname
    const baBtn = document.getElementById('btn-open-ba-resmi');
    if (baBtn && !document.getElementById('btn-opname-rekap-18')) {
      const btn = document.createElement('button');
      btn.id = 'btn-opname-rekap-18';
      btn.type = 'button';
      btn.onclick = () => window.RekapStok.openRekapModal();
      btn.className =
        'inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="layers" class="w-4 h-4"></i> Rekap 18 Kelompok';
      baBtn.parentElement?.insertBefore(btn, baBtn);
    }

    // 4. Modal Rekap 18 Kelompok Lampiran 13
    if (!document.getElementById('modal-rekap-18')) {
      const modal = document.createElement('div');
      modal.id = 'modal-rekap-18';
      modal.className =
        'no-print hidden fixed inset-0 z-[61] bg-slate-900/75 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Rekap 18 Kelompok Lampiran 13</h3>
              <p class="text-xs text-slate-500">Ringkasan subtotal per lembar persediaan (28.c.1.BBK s.d. 28.c.19.NP) untuk mencocokkan angka Berita Acara 28.c.</p>
            </div>
            <button type="button" onclick="RekapStok.closeRekapModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="p-3 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
            <div class="flex-1 min-w-0">
              <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Sumber Data Persediaan</label>
              <select id="rekap-source-select" onchange="RekapStok.onRekapSourceChange(this.value)" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white font-medium"></select>
            </div>
            <label class="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer sm:pt-4 shrink-0">
              <input id="rekap-hide-empty" type="checkbox" onchange="RekapStok.onRekapHideEmpty(this.checked)" class="rounded text-teal-600" />
              <span>Hanya tampilkan kelompok berisi</span>
            </label>
          </div>

          <div id="rekap-modal-body" class="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 min-h-[260px]"></div>

          <div class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <p id="rekap-footer-info" class="text-xs text-slate-500">Klik baris kelompok untuk melihat rincian barang.</p>
            <div class="flex flex-wrap justify-end gap-2">
              <button type="button" onclick="RekapStok.closeRekapModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
                Tutup
              </button>
              <button type="button" onclick="RekapStok.printRekap()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
                <i data-lucide="printer" class="w-4 h-4"></i> Cetak / Simpan PDF
              </button>
              <button type="button" onclick="RekapStok.downloadRekapExcel()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
                <i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Unduh Excel (.xlsx)
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 5. Modal Penanda Stok Menipis & Atur Batas Minimum
    if (!document.getElementById('modal-stok-menipis')) {
      const modal = document.createElement('div');
      modal.id = 'modal-stok-menipis';
      modal.className =
        'no-print hidden fixed inset-0 z-[61] bg-slate-900/75 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Stok Menipis & Usulan Pengadaan</h3>
              <p class="text-xs text-slate-500">Pantau barang habis atau hampir habis, ubah batas minimum langsung di tabel, dan unduh daftar usulan belanja.</p>
            </div>
            <button type="button" onclick="RekapStok.closeAlertModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="p-3 bg-slate-50 border-b border-slate-200 space-y-2.5 shrink-0">
            <div class="flex flex-wrap gap-1.5">
              <button id="alert-tab-URGENT" type="button" onclick="RekapStok.setAlertTab('URGENT')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">Menipis & Habis</button>
              <button id="alert-tab-MENIPIS" type="button" onclick="RekapStok.setAlertTab('MENIPIS')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">Menipis Saja</button>
              <button id="alert-tab-HABIS" type="button" onclick="RekapStok.setAlertTab('HABIS')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">Stok Habis (0)</button>
              <button id="alert-tab-SEMUA" type="button" onclick="RekapStok.setAlertTab('SEMUA')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">Semua Barang</button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs items-center">
              <label class="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
                <input id="alert-use-default" type="checkbox" onchange="RekapStok.onAlertSettingChange()" class="rounded text-rose-600" />
                <span>Pakai batas default bila Stok Min barang = 0</span>
              </label>
              <div class="flex items-center gap-2">
                <span class="text-slate-600 font-medium shrink-0">Batas Default:</span>
                <input id="alert-default-min" type="number" min="1" max="9999" onchange="RekapStok.onAlertSettingChange()" class="w-20 px-2.5 py-1 border border-slate-300 rounded-lg bg-white text-center font-semibold" />
                <span class="text-slate-500">unit</span>
              </div>
              <input id="alert-search-input" type="text" oninput="RekapStok.onAlertSearch(this.value)" placeholder="Cari nama barang / NUSP / rak..." class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
          </div>

          <div id="alert-modal-body" class="flex-1 overflow-auto p-3 md:p-4 min-h-[260px]"></div>

          <div class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <p id="alert-footer-info" class="text-xs text-slate-500">Ubah angka kolom Stok Min untuk mengatur batas peringatan per barang.</p>
            <div class="flex flex-wrap justify-end gap-2">
              <button type="button" onclick="RekapStok.closeAlertModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
                Tutup
              </button>
              <button type="button" onclick="RekapStok.printUsulan()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
                <i data-lucide="printer" class="w-4 h-4"></i> Cetak Usulan
              </button>
              <button type="button" onclick="RekapStok.downloadUsulanExcel()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
                <i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Excel Usulan (.xlsx)
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  // ==================== RENDER DASHBOARD & BADGES ====================

  function renderDashboardWidgets() {
    if (isRenderingWidgets) return;
    isRenderingWidgets = true;

    try {
      injectUI();
      const alertInfo = evaluateStockAlerts();
      const rekap = buildRekap18('STOK_SAAT_INI');

      // Update lencana tombol Stok Menipis di Master Barang
      const badgeEl = document.getElementById('badge-barang-alert');
      if (badgeEl) {
        const urgentCount = alertInfo.menipis.length + alertInfo.habis.length;
        badgeEl.textContent = String(urgentCount);
      }

      // Render Kartu Stok Menipis di Dashboard
      const alertCard = document.getElementById('dash-card-stok-alert');
      if (alertCard) {
        const topUrgent = alertInfo.urgent.slice(0, 5);
        const listHtml =
          alertInfo.all.length === 0
            ? '<p class="text-xs text-slate-400 py-4 text-center">Belum ada barang di Master Barang.</p>'
            : topUrgent.length === 0
            ? '<div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">Semua barang berada di atas batas minimum.</div>'
            : `<div class="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                ${topUrgent
                  .map((item) => {
                    const isHabis = item.status === 'HABIS';
                    const badgeCls = isHabis
                      ? 'bg-red-100 text-red-700'
                      : 'bg-amber-100 text-amber-800';
                    const label = isHabis ? 'HABIS' : 'MENIPIS';
                    return `
                      <div class="px-3 py-2 flex items-center justify-between gap-2 bg-white hover:bg-slate-50 text-xs">
                        <div class="min-w-0">
                          <p class="font-semibold text-slate-800 truncate">${DB.esc(item.brg.nama_barang)}</p>
                          <p class="text-[11px] text-slate-500">
                            Sisa: <strong class="${isHabis ? 'text-red-600' : 'text-amber-700'}">${item.stok.toLocaleString('id-ID')} ${DB.esc(item.brg.satuan || '')}</strong>
                            • Batas: ${item.effectiveMin > 0 ? item.effectiveMin.toLocaleString('id-ID') : '-'}
                            ${item.brg.lokasi_rak ? `• ${DB.esc(item.brg.lokasi_rak)}` : ''}
                          </p>
                        </div>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${badgeCls}">${label}</span>
                      </div>
                    `;
                  })
                  .join('')}
              </div>`;

        alertCard.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <i data-lucide="alert-triangle" class="w-4 h-4 text-rose-600"></i>
                Pantauan Stok Menipis & Habis
              </h3>
              <p class="text-[11px] text-slate-500 mt-0.5">Batas default saat ini: <strong>${alertInfo.cfg.defaultMin}</strong> unit (${alertInfo.cfg.useDefaultForZero ? 'aktif untuk barang tanpa batas khusus' : 'nonaktif — hanya pakai batas per barang'}).</p>
            </div>
            <button type="button" onclick="RekapStok.openAlertModal('URGENT')" class="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-[11px] font-semibold shrink-0">
              Lihat Semua
            </button>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center">
            <button type="button" onclick="RekapStok.openAlertModal('MENIPIS')" class="p-2 rounded-lg bg-amber-50 hover:bg-amber-100/80 border border-amber-200 transition">
              <p class="text-[10px] font-medium text-amber-800">Menipis</p>
              <p class="text-lg font-bold text-amber-700">${alertInfo.menipis.length}</p>
            </button>
            <button type="button" onclick="RekapStok.openAlertModal('HABIS')" class="p-2 rounded-lg bg-red-50 hover:bg-red-100/80 border border-red-200 transition">
              <p class="text-[10px] font-medium text-red-800">Habis (0)</p>
              <p class="text-lg font-bold text-red-700">${alertInfo.habis.length}</p>
            </button>
            <button type="button" onclick="RekapStok.openAlertModal('SEMUA')" class="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 transition">
              <p class="text-[10px] font-medium text-emerald-800">Aman</p>
              <p class="text-lg font-bold text-emerald-700">${alertInfo.aman.length}</p>
            </button>
          </div>

          ${listHtml}
        `;
      }

      // Render Kartu Rekap 18 Kelompok di Dashboard
      const rekapCard = document.getElementById('dash-card-rekap-18');
      if (rekapCard) {
        const activeRows = rekap.groups.filter((g) => g.itemCount > 0 || g.totalJumlah > 0);
        const topGroups = activeRows
          .slice()
          .sort((a, b) => b.totalJumlah - a.totalJumlah || b.itemCount - a.itemCount)
          .slice(0, 6);

        const tblHtml =
          topGroups.length === 0
            ? '<p class="text-xs text-slate-400 py-4 text-center">Belum ada barang yang terkelompokkan ke Lampiran 13.</p>'
            : `<div class="overflow-x-auto border border-slate-200 rounded-lg">
                <table class="w-full text-xs border-collapse">
                  <thead class="bg-slate-50 text-slate-600">
                    <tr>
                      <th class="px-2.5 py-1.5 text-left font-semibold">Kelompok</th>
                      <th class="px-2 py-1.5 text-right font-semibold">Item</th>
                      <th class="px-2.5 py-1.5 text-right font-semibold">Nilai (Rp)</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${topGroups
                      .map(
                        (g) => `
                      <tr class="hover:bg-teal-50/40 cursor-pointer" onclick="RekapStok.openRekapAtSheet('${DB.esc(g.sheet)}')">
                        <td class="px-2.5 py-1.5">
                          <span class="font-mono text-[10px] font-bold text-teal-700">${DB.esc(g.sheet)}</span>
                          <span class="text-slate-600 block truncate max-w-[200px] text-[11px]">${DB.esc(g.jenis)}</span>
                        </td>
                        <td class="px-2 py-1.5 text-right text-slate-700 whitespace-nowrap">${g.positiveCount}/${g.itemCount}</td>
                        <td class="px-2.5 py-1.5 text-right font-semibold text-slate-900 whitespace-nowrap">${DB.formatRupiah(g.totalJumlah)}</td>
                      </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>`;

        rekapCard.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <i data-lucide="layers" class="w-4 h-4 text-teal-600"></i>
                Rekap 18 Kelompok Lampiran 13
              </h3>
              <p class="text-[11px] text-slate-500 mt-0.5">${rekap.activeGroupsCount} dari 18 sheet terisi • ${rekap.valuedGroupsCount} bernilai &gt; Rp 0.</p>
            </div>
            <button type="button" onclick="RekapStok.openRekapModal()" class="px-2.5 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 rounded-lg text-[11px] font-semibold shrink-0">
              Buka 18 Sheet
            </button>
          </div>

          <div class="p-3 rounded-lg bg-slate-900 text-white space-y-0.5">
            <p class="text-[10px] uppercase tracking-wide text-slate-300">Total Nilai Persediaan (Acuan Sheet 28.c)</p>
            <p class="text-lg font-bold text-emerald-400">${DB.formatRupiah(rekap.grandTotal)}</p>
            <p class="text-[11px] text-slate-300 italic">${DB.esc(terbilangAngka(rekap.grandTotal))} Rupiah</p>
          </div>

          ${tblHtml}
        `;
      }

      if (window.lucide) lucide.createIcons();
    } finally {
      isRenderingWidgets = false;
    }
  }

  // ==================== MODAL REKAP 18 KELOMPOK ====================

  function populateRekapSources() {
    const sel = document.getElementById('rekap-source-select');
    if (!sel) return;
    const data = DB.getData();
    const activeCount = data.barang.filter((b) => b.is_active !== false).length;
    const sessions = data.sesi_opname.filter((s) => s.status !== 'DRAFT' && s.status !== 'CANCELLED');

    let html = `<option value="STOK_SAAT_INI">Saldo Persediaan Sistem Saat Ini (${activeCount} item)</option>`;
    for (const s of sessions) {
      html += `<option value="${DB.esc(s.id)}">Sesi Opname: ${DB.esc(s.kode_sesi)} — ${DB.esc(s.judul_sesi)} (${DB.esc(s.status)})</option>`;
    }
    sel.innerHTML = html;

    if (rekapSourceId !== 'STOK_SAAT_INI' && !sessions.some((s) => s.id === rekapSourceId)) {
      rekapSourceId = 'STOK_SAAT_INI';
    }
    sel.value = rekapSourceId;
  }

  function openRekapModal() {
    injectUI();
    populateRekapSources();
    const chk = document.getElementById('rekap-hide-empty');
    if (chk) chk.checked = rekapHideEmpty;
    renderModalRekap();
    document.getElementById('modal-rekap-18')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function openRekapAtSheet(sheetName) {
    expandedSheets.add(sheetName);
    openRekapModal();
  }

  function closeRekapModal() {
    document.getElementById('modal-rekap-18')?.classList.add('hidden');
  }

  function onRekapSourceChange(val) {
    rekapSourceId = val || 'STOK_SAAT_INI';
    renderModalRekap();
  }

  function onRekapHideEmpty(checked) {
    rekapHideEmpty = Boolean(checked);
    renderModalRekap();
  }

  function toggleExpandSheet(sheetName) {
    if (expandedSheets.has(sheetName)) expandedSheets.delete(sheetName);
    else expandedSheets.add(sheetName);
    renderModalRekap();
  }

  function renderModalRekap() {
    const body = document.getElementById('rekap-modal-body');
    const footer = document.getElementById('rekap-footer-info');
    if (!body) return;

    const rekap = buildRekap18(rekapSourceId);
    const displayGroups = rekapHideEmpty ? rekap.groups.filter((g) => g.itemCount > 0) : rekap.groups;

    const rowsHtml = displayGroups
      .map((g) => {
        const origIdx = LAMPIRAN_DEFS.findIndex((d) => d.sheet === g.sheet) + 1;
        const isOpen = expandedSheets.has(g.sheet);
        const expandRow = isOpen
          ? `<tr class="bg-teal-50/40">
              <td colspan="8" class="border border-slate-200 px-3 py-2">
                ${
                  g.items.length === 0
                    ? '<p class="text-xs italic text-slate-500">Nihil — tidak ada barang pada kelompok ini.</p>'
                    : `<div class="overflow-x-auto">
                        <table class="w-full text-[11px] border-collapse bg-white rounded border border-teal-200">
                          <thead class="bg-teal-100/70 text-teal-900">
                            <tr>
                              <th class="px-2 py-1 text-left w-40">Kode NUSP</th>
                              <th class="px-2 py-1 text-left">Uraian Barang</th>
                              <th class="px-2 py-1 text-center w-16">Satuan</th>
                              <th class="px-2 py-1 text-right w-14">Vol</th>
                              <th class="px-2 py-1 text-right w-24">Harga/Unit</th>
                              <th class="px-2 py-1 text-right w-24">Jumlah</th>
                            </tr>
                          </thead>
                          <tbody class="divide-y divide-slate-100">
                            ${g.items
                              .map(
                                (it) => `
                              <tr>
                                <td class="px-2 py-1 font-mono text-[10px]">${DB.esc(it.kode)}</td>
                                <td class="px-2 py-1">${DB.esc(it.uraian)}</td>
                                <td class="px-2 py-1 text-center">${DB.esc(it.satuan)}</td>
                                <td class="px-2 py-1 text-right font-semibold">${Number(it.volume).toLocaleString('id-ID')}</td>
                                <td class="px-2 py-1 text-right">${Number(it.harga) === 0 ? '-' : DB.formatRupiah(it.harga)}</td>
                                <td class="px-2 py-1 text-right font-semibold">${Number(it.jumlah) === 0 ? '-' : DB.formatRupiah(it.jumlah)}</td>
                              </tr>`
                              )
                              .join('')}
                          </tbody>
                        </table>
                      </div>`
                }
              </td>
            </tr>`
          : '';

        return `
          <tr class="hover:bg-teal-50/40 cursor-pointer ${g.itemCount === 0 ? 'text-slate-400' : ''}" onclick="RekapStok.toggleExpandSheet('${DB.esc(g.sheet)}')">
            <td class="border border-slate-200 px-2 py-1.5 text-center">${origIdx}</td>
            <td class="border border-slate-200 px-2 py-1.5 font-mono text-[11px] font-semibold whitespace-nowrap">
              <span class="inline-block w-3 text-slate-400">${isOpen ? '▾' : '▸'}</span> ${DB.esc(g.sheet)}
            </td>
            <td class="border border-slate-200 px-2.5 py-1.5 font-medium">${DB.esc(g.jenis)}</td>
            <td class="border border-slate-200 px-2 py-1.5 text-right">${g.itemCount}</td>
            <td class="border border-slate-200 px-2 py-1.5 text-right">${g.positiveCount}</td>
            <td class="border border-slate-200 px-2 py-1.5 text-right">${g.totalVolume.toLocaleString('id-ID')}</td>
            <td class="border border-slate-200 px-2.5 py-1.5 text-right font-semibold whitespace-nowrap">${g.totalJumlah === 0 ? '-' : DB.formatRupiah(g.totalJumlah)}</td>
            <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap">${g.percent.toFixed(1)}%</td>
          </tr>
          ${expandRow}
        `;
      })
      .join('');

    body.innerHTML = `
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
        <div class="p-2.5 rounded-lg border border-teal-200 bg-teal-50/60 col-span-2 md:col-span-1">
          <p class="text-[11px] text-teal-800">Total Nilai (28.c)</p>
          <p class="text-base font-bold text-teal-900">${DB.formatRupiah(rekap.grandTotal)}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500">Kelompok Terisi</p>
          <p class="text-base font-bold text-slate-900">${rekap.activeGroupsCount} / 18</p>
        </div>
        <div class="p-2.5 rounded-lg border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500">Jenis Barang (Ber-saldo)</p>
          <p class="text-base font-bold text-slate-900">${rekap.totalItems} <span class="text-xs font-normal text-slate-500">(${rekap.totalPositiveItems})</span></p>
        </div>
        <div class="p-2.5 rounded-lg border border-slate-200 bg-white col-span-2 md:col-span-1">
          <p class="text-[11px] text-slate-500">Total Volume</p>
          <p class="text-base font-bold text-slate-900">${rekap.totalVolume.toLocaleString('id-ID')}</p>
        </div>
      </div>

      <div class="px-3 py-2 rounded-lg bg-slate-900 text-white text-xs">
        <span class="text-slate-300">Terbilang:</span> <em class="font-semibold text-emerald-300">${DB.esc(terbilangAngka(rekap.grandTotal))} Rupiah</em>
      </div>

      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[740px]">
          <thead class="bg-slate-100 text-slate-700">
            <tr>
              <th class="border border-slate-200 px-2 py-2 w-10">No</th>
              <th class="border border-slate-200 px-2 py-2 w-40 text-left">Sheet Lampiran</th>
              <th class="border border-slate-200 px-2.5 py-2 text-left">Jenis Persediaan</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Item</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Saldo&gt;0</th>
              <th class="border border-slate-200 px-2 py-2 w-20 text-right">Volume</th>
              <th class="border border-slate-200 px-2.5 py-2 w-32 text-right">Nilai (Rp)</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Porsi</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr class="bg-slate-100 font-bold">
              <td colspan="3" class="border border-slate-200 px-2.5 py-2">JUMLAH TOTAL (REKAP 28.c)</td>
              <td class="border border-slate-200 px-2 py-2 text-right">${rekap.totalItems}</td>
              <td class="border border-slate-200 px-2 py-2 text-right">${rekap.totalPositiveItems}</td>
              <td class="border border-slate-200 px-2 py-2 text-right">${rekap.totalVolume.toLocaleString('id-ID')}</td>
              <td class="border border-slate-200 px-2.5 py-2 text-right">${DB.formatRupiah(rekap.grandTotal)}</td>
              <td class="border border-slate-200 px-2 py-2 text-right">${rekap.grandTotal > 0 ? '100.0%' : '0.0%'}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    if (footer) {
      footer.textContent = `Sumber: ${rekap.sourceLabel} • Klik baris sheet untuk melihat rincian barang.`;
    }
  }

  // ==================== MODAL STOK MENIPIS ====================

  function openAlertModal(defaultTab = 'URGENT') {
    injectUI();
    alertTab = defaultTab || 'URGENT';
    const cfg = getAlertConfig();
    const chk = document.getElementById('alert-use-default');
    const inp = document.getElementById('alert-default-min');
    const srch = document.getElementById('alert-search-input');
    if (chk) chk.checked = cfg.useDefaultForZero;
    if (inp) inp.value = String(cfg.defaultMin);
    if (srch) srch.value = alertSearch;

    renderModalAlert();
    document.getElementById('modal-stok-menipis')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeAlertModal() {
    document.getElementById('modal-stok-menipis')?.classList.add('hidden');
  }

  function setAlertTab(tab) {
    alertTab = tab;
    renderModalAlert();
  }

  function onAlertSearch(val) {
    alertSearch = val || '';
    renderModalAlert();
  }

  function onAlertSettingChange() {
    const useDefaultForZero = document.getElementById('alert-use-default')?.checked ?? true;
    const defaultMin = Math.max(1, Math.min(9999, Math.floor(Number(document.getElementById('alert-default-min')?.value || 3))));
    saveAlertConfig({ useDefaultForZero, defaultMin });
    renderDashboardWidgets();
    renderModalAlert();
    DB.toast(`Batas default diperbarui: ${defaultMin} unit.`, 'info');
  }

  function updateItemMinStock(barangId, rawVal) {
    const val = Math.max(0, Math.min(99999, Math.floor(Number(rawVal) || 0)));
    const data = DB.getData();
    const brg = data.barang.find((b) => b.id === barangId);
    if (!brg) return;

    brg.stok_minimal = val;
    brg.updated_at = new Date().toISOString();
    DB.saveData();
    DB.refreshAll();
    DB.toast(`Batas minimal "${brg.nama_barang}" disimpan: ${val === 0 ? 'ikut default' : val}.`, 'info');
  }

  function jumpToMasuk(barangId) {
    closeAlertModal();
    DB.switchPage('mutasi');
    setTimeout(() => {
      const selBrg = document.getElementById('mutasi-barang-id');
      const selJenis = document.getElementById('mutasi-jenis');
      const inpJml = document.getElementById('mutasi-jumlah');
      if (selBrg) selBrg.value = barangId;
      if (selJenis) selJenis.value = 'MASUK';
      if (inpJml) {
        inpJml.value = '1';
        inpJml.focus();
        inpJml.select();
      }
      window.MasterApp?.checkMutasiFreeze?.();
    }, 80);
  }

  function jumpToKartu(barangId) {
    if (!window.KartuStok) {
      DB.toast('Modul Kartu Stok belum terpasang.', 'warning');
      return;
    }
    closeAlertModal();
    window.KartuStok.openModal('KARTU', barangId);
  }

  function getFilteredAlertRows(info) {
    let base = info.urgent;
    if (alertTab === 'MENIPIS') base = info.menipis;
    else if (alertTab === 'HABIS') base = info.habis;
    else if (alertTab === 'SEMUA') base = info.all;

    const q = alertSearch.trim().toLowerCase();
    if (!q) return base;
    return base.filter((x) =>
      [x.brg.nama_barang, x.brg.kode_sku, x.brg.lokasi_rak, x.brg.kategori]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }

  function renderModalAlert() {
    const body = document.getElementById('alert-modal-body');
    const footer = document.getElementById('alert-footer-info');
    if (!body) return;

    const info = evaluateStockAlerts();
    const tabCounts = {
      URGENT: `Menipis & Habis (${info.urgent.length})`,
      MENIPIS: `Menipis (${info.menipis.length})`,
      HABIS: `Habis 0 (${info.habis.length})`,
      SEMUA: `Semua Barang (${info.all.length})`
    };

    const activeCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 text-white transition';
    const idleCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';
    for (const k of Object.keys(tabCounts)) {
      const btn = document.getElementById(`alert-tab-${k}`);
      if (btn) {
        btn.textContent = tabCounts[k];
        btn.className = alertTab === k ? activeCls : idleCls;
      }
    }

    const rows = getFilteredAlertRows(info);
    if (rows.length === 0) {
      body.innerHTML = `<div class="py-12 text-center text-sm text-slate-400">Tidak ada barang pada daftar ini.</div>`;
      if (footer) footer.textContent = '0 barang ditampilkan.';
      return;
    }

    const estTotal = rows.reduce((s, r) => s + r.estimasiBiaya, 0);

    body.innerHTML = `
      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[780px]">
          <thead class="bg-slate-100 text-slate-700">
            <tr>
              <th class="border border-slate-200 px-2 py-2 text-left">Barang & Kode NUSP</th>
              <th class="border border-slate-200 px-2 py-2 w-20 text-center">Status</th>
              <th class="border border-slate-200 px-2 py-2 w-20 text-right">Stok</th>
              <th class="border border-slate-200 px-2 py-2 w-24 text-center">Stok Min</th>
              <th class="border border-slate-200 px-2 py-2 w-20 text-right">Usulan</th>
              <th class="border border-slate-200 px-2 py-2 w-28 text-right">Est. Biaya</th>
              <th class="border border-slate-200 px-2 py-2 w-32 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map((r) => {
                const badge =
                  r.status === 'HABIS'
                    ? '<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold">HABIS</span>'
                    : r.status === 'MENIPIS'
                    ? '<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">MENIPIS</span>'
                    : '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">AMAN</span>';
                return `
                  <tr class="hover:bg-slate-50">
                    <td class="border border-slate-200 px-2.5 py-1.5">
                      <p class="font-semibold text-slate-900">${DB.esc(r.brg.nama_barang)}</p>
                      <p class="text-[10px] text-slate-500">
                        <span class="font-mono">${DB.esc(r.brg.kode_sku || '-')}</span>
                        ${r.brg.lokasi_rak ? ` • ${DB.esc(r.brg.lokasi_rak)}` : ''}
                      </p>
                    </td>
                    <td class="border border-slate-200 px-2 py-1.5 text-center">${badge}</td>
                    <td class="border border-slate-200 px-2 py-1.5 text-right font-bold whitespace-nowrap">
                      ${r.stok.toLocaleString('id-ID')} <span class="font-normal text-slate-500">${DB.esc(r.brg.satuan || '')}</span>
                    </td>
                    <td class="border border-slate-200 px-2 py-1.5 text-center">
                      <input
                        type="number"
                        min="0"
                        max="99999"
                        value="${r.ownMin}"
                        title="Isi 0 untuk mengikuti batas default (${info.cfg.defaultMin})"
                        onchange="RekapStok.updateItemMinStock('${DB.esc(r.brg.id)}', this.value)"
                        class="w-16 px-1.5 py-1 border border-slate-300 rounded text-xs text-center font-semibold bg-white"
                      />
                      ${r.usesDefault ? `<div class="text-[9px] text-slate-400">default: ${info.cfg.defaultMin}</div>` : ''}
                    </td>
                    <td class="border border-slate-200 px-2 py-1.5 text-right font-semibold text-sky-800">
                      ${r.usulanBeli > 0 ? `+${r.usulanBeli.toLocaleString('id-ID')}` : '-'}
                    </td>
                    <td class="border border-slate-200 px-2 py-1.5 text-right whitespace-nowrap">
                      ${r.estimasiBiaya > 0 ? DB.formatRupiah(r.estimasiBiaya) : '-'}
                    </td>
                    <td class="border border-slate-200 px-2 py-1.5 text-center whitespace-nowrap">
                      <button type="button" onclick="RekapStok.jumpToMasuk('${DB.esc(r.brg.id)}')" class="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-semibold rounded mr-1">
                        + Masuk
                      </button>
                      <button type="button" onclick="RekapStok.jumpToKartu('${DB.esc(r.brg.id)}')" class="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-[10px] font-semibold rounded">
                        Kartu
                      </button>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    if (footer) {
      footer.textContent = `${rows.length} barang ditampilkan • Estimasi belanja usulan: ${DB.formatRupiah(estTotal)}.`;
    }
  }

  // ==================== EKSPOR EXCEL & CETAK ====================

  function addKopSuratExcel(ws, logoId, cfg, totalCols) {
    const lastColLetter = String.fromCharCode(64 + totalCols);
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
      ws.mergeCells(`B${kl.row}:${lastColLetter}${kl.row}`);
      const c = ws.getCell(`B${kl.row}`);
      c.value = kl.text;
      c.font = kl.font;
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getRow(kl.row).height = kl.height;
    }
    ws.getRow(6).height = 8;
    for (let colIdx = 1; colIdx <= totalCols; colIdx++) {
      ws.getCell(6, colIdx).border = { bottom: { style: 'double', color: { argb: 'FF000000' } } };
    }
  }

  function addSignatureExcel(ws, startRow, totalCols, rightStartCol, cfg, tglUpper) {
    const lastColL = String.fromCharCode(64 + totalCols);
    const rightStartL = String.fromCharCode(64 + rightStartCol);

    ws.mergeCells(`${rightStartL}${startRow}:${lastColL}${startRow}`);
    ws.getCell(`${rightStartL}${startRow}`).value = `${cfg.kota},  ${tglUpper}`;
    ws.getCell(`${rightStartL}${startRow}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${startRow}`).font = { name: 'Calibri', size: 10 };

    const rJab = startRow + 1;
    ws.mergeCells(`B${rJab}:D${rJab}`);
    ws.getCell(`B${rJab}`).value = 'PENGURUS BARANG PENGGUNA';
    ws.getCell(`B${rJab}`).alignment = { horizontal: 'center' };
    ws.getCell(`B${rJab}`).font = { name: 'Arial Narrow', size: 10 };

    ws.mergeCells(`${rightStartL}${rJab}:${lastColL}${rJab}`);
    ws.getCell(`${rightStartL}${rJab}`).value = 'PEMBANTU PENGURUS BARANG PENGGUNA';
    ws.getCell(`${rightStartL}${rJab}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${rJab}`).font = { name: 'Arial Narrow', size: 10 };

    const rNama = startRow + 5;
    ws.mergeCells(`B${rNama}:D${rNama}`);
    ws.getCell(`B${rNama}`).value = cfg.pihak1Nama;
    ws.getCell(`B${rNama}`).alignment = { horizontal: 'center' };
    ws.getCell(`B${rNama}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };

    ws.mergeCells(`${rightStartL}${rNama}:${lastColL}${rNama}`);
    ws.getCell(`${rightStartL}${rNama}`).value = cfg.pembantuNama;
    ws.getCell(`${rightStartL}${rNama}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${rNama}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };

    const rNip = startRow + 6;
    ws.mergeCells(`B${rNip}:D${rNip}`);
    ws.getCell(`B${rNip}`).value = `NIP. ${cfg.pihak1Nip}`;
    ws.getCell(`B${rNip}`).alignment = { horizontal: 'center' };
    ws.getCell(`B${rNip}`).font = { name: 'Arial Narrow', size: 10 };

    ws.mergeCells(`${rightStartL}${rNip}:${lastColL}${rNip}`);
    ws.getCell(`${rightStartL}${rNip}`).value = `NIP. ${cfg.pembantuNip}`;
    ws.getCell(`${rightStartL}${rNip}`).alignment = { horizontal: 'center' };
    ws.getCell(`${rightStartL}${rNip}`).font = { name: 'Arial Narrow', size: 10 };

    const rMen = startRow + 8;
    ws.mergeCells(`A${rMen}:${lastColL}${rMen}`);
    ws.getCell(`A${rMen}`).value = 'MENGETAHUI';
    ws.getCell(`A${rMen}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${rMen}`).font = { name: 'Calibri', size: 10 };

    const rJabK = startRow + 9;
    ws.mergeCells(`A${rJabK}:${lastColL}${rJabK}`);
    ws.getCell(`A${rJabK}`).value = cfg.pihak2JabatanLampiran;
    ws.getCell(`A${rJabK}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${rJabK}`).font = { name: 'Arial Narrow', size: 10 };

    const rNamaK = startRow + 13;
    ws.mergeCells(`A${rNamaK}:${lastColL}${rNamaK}`);
    ws.getCell(`A${rNamaK}`).value = cfg.pihak2Nama;
    ws.getCell(`A${rNamaK}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${rNamaK}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };

    const rNipK = startRow + 14;
    ws.mergeCells(`A${rNipK}:${lastColL}${rNipK}`);
    ws.getCell(`A${rNipK}`).value = `NIP. ${cfg.pihak2Nip}`;
    ws.getCell(`A${rNipK}`).alignment = { horizontal: 'center' };
    ws.getCell(`A${rNipK}`).font = { name: 'Arial Narrow', size: 10 };
  }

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

  function buildSignatureHtml(cfg, tglUpper) {
    return `
      <table style="width:100%;text-align:center;font-size:9pt;margin-top:16px;page-break-inside:avoid;">
        <tr>
          <td style="width:50%;"></td>
          <td style="width:50%;">${DB.esc(cfg.kota)},  ${DB.esc(tglUpper)}</td>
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
          <td colspan="2" style="padding-top:12px;">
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

  async function saveWorkbookBlob(wb, filename) {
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
  }

  async function downloadRekapExcel() {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library ExcelJS belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const cfg = getOfficialConfig();
    const rekap = buildRekap18(rekapSourceId);
    const tglUpper = formatTanggalUpper(new Date());
    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';

    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    const ws = wb.addWorksheet('Rekap 18 Kelompok', {
      pageSetup: {
        paperSize: 9,
        orientation: 'portrait',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        margins: { left: 0.45, right: 0.4, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.2 }
      }
    });

    ws.columns = [
      { width: 5 },  // A: No
      { width: 22 }, // B: Sheet
      { width: 42 }, // C: Jenis
      { width: 10 }, // D: Item
      { width: 11 }, // E: Ber-saldo
      { width: 11 }, // F: Volume
      { width: 17 }, // G: Nilai
      { width: 10 }  // H: Porsi
    ];

    const logoId = wb.addImage({ base64: LOGO_SALATIGA_B64, extension: 'png' });
    addKopSuratExcel(ws, logoId, cfg, 8);

    ws.mergeCells('A8:H8');
    ws.getCell('A8').value = 'REKAPITULASI STOCK OPNAME (18 KELOMPOK LAMPIRAN 13)';
    ws.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells('A9:H9');
    ws.getCell('A9').value = `Per ${tglUpper}`;
    ws.getCell('A9').font = { name: 'Arial', size: 10, bold: true };
    ws.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells('A10:H10');
    ws.getCell('A10').value = `Sumber: ${rekap.sourceLabel}`;
    ws.getCell('A10').font = { name: 'Arial', size: 9, italic: true };
    ws.getCell('A10').alignment = { horizontal: 'center', vertical: 'middle' };

    const headers = ['NO', 'SHEET LAMPIRAN', 'JENIS PERSEDIAAN', 'JML ITEM', 'SALDO > 0', 'TOTAL VOLUME', 'NILAI (Rp)', 'PORSI'];
    ws.getRow(11).height = 18;
    ws.getRow(12).height = 14;
    ws.getRow(13).height = 15;

    for (let c = 1; c <= 8; c++) {
      const colL = String.fromCharCode(64 + c);
      ws.mergeCells(`${colL}11:${colL}12`);
      const hc = ws.getCell(11, c);
      hc.value = headers[c - 1];
      hc.font = { name: 'Calibri', size: 10, bold: true };
      hc.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      hc.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      const lb = c === 1 ? { style: 'medium' } : { style: 'thin' };
      const rb = c === 8 ? { style: 'medium' } : { style: 'thin' };
      ws.getCell(11, c).border = { top: { style: 'medium' }, left: lb, right: rb };
      ws.getCell(12, c).border = { bottom: { style: 'medium' }, left: lb, right: rb };

      const nc = ws.getCell(13, c);
      nc.value = c;
      nc.font = { name: 'Calibri', size: 9, bold: true };
      nc.alignment = { horizontal: 'center', vertical: 'middle' };
      nc.border = { top: { style: 'medium' }, bottom: { style: 'medium' }, left: lb, right: rb };
    }

    const startRow = 14;
    const totalRow = startRow + rekap.groups.length;
    rekap.groups.forEach((g, idx) => {
      const r = startRow + idx;
      const isLast = idx === rekap.groups.length - 1;
      ws.getRow(r).height = 18;
      ws.getCell(r, 1).value = idx + 1;
      ws.getCell(r, 2).value = g.sheet;
      ws.getCell(r, 3).value = g.jenis;
      ws.getCell(r, 4).value = g.itemCount;
      ws.getCell(r, 5).value = g.positiveCount;
      ws.getCell(r, 6).value = g.totalVolume;
      ws.getCell(r, 7).value = g.totalJumlah;
      ws.getCell(r, 8).value = {
        formula: `IF(G${totalRow}>0,G${r}/G${totalRow},0)`,
        result: rekap.grandTotal > 0 ? g.totalJumlah / rekap.grandTotal : 0
      };

      ws.getCell(r, 1).alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getCell(r, 2).alignment = { horizontal: 'left', vertical: 'middle' };
      ws.getCell(r, 3).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
      ws.getCell(r, 4).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 5).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 6).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 7).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(r, 8).alignment = { horizontal: 'right', vertical: 'middle' };

      ws.getCell(r, 4).numFmt = '#,##0';
      ws.getCell(r, 5).numFmt = '#,##0';
      ws.getCell(r, 6).numFmt = '#,##0';
      ws.getCell(r, 7).numFmt = accountingFmt;
      ws.getCell(r, 8).numFmt = '0.0%';

      for (let c = 1; c <= 8; c++) {
        ws.getCell(r, c).font = { name: 'Calibri', size: 10 };
        ws.getCell(r, c).border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 8 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    ws.getRow(totalRow).height = 20;
    ws.mergeCells(`A${totalRow}:C${totalRow}`);
    ws.getCell(totalRow, 1).value = 'JUMLAH TOTAL (ACUAN SHEET 28.c)';
    ws.getCell(totalRow, 4).value = { formula: `SUM(D${startRow}:D${totalRow - 1})`, result: rekap.totalItems };
    ws.getCell(totalRow, 5).value = { formula: `SUM(E${startRow}:E${totalRow - 1})`, result: rekap.totalPositiveItems };
    ws.getCell(totalRow, 6).value = { formula: `SUM(F${startRow}:F${totalRow - 1})`, result: rekap.totalVolume };
    ws.getCell(totalRow, 7).value = { formula: `SUM(G${startRow}:G${totalRow - 1})`, result: rekap.grandTotal };
    ws.getCell(totalRow, 8).value = { formula: `SUM(H${startRow}:H${totalRow - 1})`, result: rekap.grandTotal > 0 ? 1 : 0 };

    ws.getCell(totalRow, 4).numFmt = '#,##0';
    ws.getCell(totalRow, 5).numFmt = '#,##0';
    ws.getCell(totalRow, 6).numFmt = '#,##0';
    ws.getCell(totalRow, 7).numFmt = accountingFmt;
    ws.getCell(totalRow, 8).numFmt = '0.0%';

    for (let c = 1; c <= 8; c++) {
      const cell = ws.getCell(totalRow, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.alignment = { horizontal: c >= 4 ? 'right' : 'left', vertical: 'middle' };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 8 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    const rTerb = totalRow + 1;
    ws.mergeCells(`A${rTerb}:H${rTerb}`);
    ws.getCell(`A${rTerb}`).value = `Terbilang: ${terbilangAngka(rekap.grandTotal)} Rupiah`;
    ws.getCell(`A${rTerb}`).font = { name: 'Calibri', size: 10, italic: true, bold: true };
    ws.getRow(rTerb).height = 20;

    addSignatureExcel(ws, totalRow + 3, 8, 6, cfg, tglUpper);

    const filename = `REKAP-18-KELOMPOK-${toLocalDateStr()}.xlsx`;
    await saveWorkbookBlob(wb, filename);
    DB.toast(`File ${filename} berhasil diunduh.`);
  }

  function printRekap() {
    const cfg = getOfficialConfig();
    const rekap = buildRekap18(rekapSourceId);
    const tglUpper = formatTanggalUpper(new Date());
    const displayGroups = rekapHideEmpty ? rekap.groups.filter((g) => g.itemCount > 0) : rekap.groups;

    const rowsHtml = displayGroups
      .map(
        (g) => `
        <tr>
          <td style="border:1px solid #000;padding:4px 5px;text-align:center;">${LAMPIRAN_DEFS.findIndex((d) => d.sheet === g.sheet) + 1}</td>
          <td style="border:1px solid #000;padding:4px 5px;font-family:monospace;font-size:8.5pt;">${DB.esc(g.sheet)}</td>
          <td style="border:1px solid #000;padding:4px 6px;">${DB.esc(g.jenis)}</td>
          <td style="border:1px solid #000;padding:4px 5px;text-align:right;">${g.itemCount}</td>
          <td style="border:1px solid #000;padding:4px 5px;text-align:right;">${g.positiveCount}</td>
          <td style="border:1px solid #000;padding:4px 5px;text-align:right;">${g.totalVolume.toLocaleString('id-ID')}</td>
          <td style="border:1px solid #000;padding:4px 6px;text-align:right;">${g.totalJumlah === 0 ? '-' : g.totalJumlah.toLocaleString('id-ID')}</td>
          <td style="border:1px solid #000;padding:4px 5px;text-align:right;">${g.percent.toFixed(1)}%</td>
        </tr>`
      )
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <div style="font-family:Arial,sans-serif;font-size:9.5pt;color:#000;">
        ${buildKopSuratHtml(cfg)}
        <div style="text-align:center;margin-bottom:10px;">
          <div style="font-size:11.5pt;font-weight:bold;text-decoration:underline;">REKAPITULASI STOCK OPNAME (18 KELOMPOK LAMPIRAN 13)</div>
          <div style="font-size:9.5pt;font-weight:bold;">Per ${DB.esc(tglUpper)}</div>
          <div style="font-size:8.5pt;font-style:italic;">Sumber: ${DB.esc(rekap.sourceLabel)}</div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:8.5pt;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1.5px solid #000;padding:4px;width:28px;">NO</th>
              <th style="border:1.5px solid #000;padding:4px;width:118px;">SHEET</th>
              <th style="border:1.5px solid #000;padding:4px;text-align:left;">JENIS PERSEDIAAN</th>
              <th style="border:1.5px solid #000;padding:4px;width:44px;">ITEM</th>
              <th style="border:1.5px solid #000;padding:4px;width:54px;">SALDO&gt;0</th>
              <th style="border:1.5px solid #000;padding:4px;width:56px;">VOLUME</th>
              <th style="border:1.5px solid #000;padding:4px;width:96px;">NILAI (Rp)</th>
              <th style="border:1.5px solid #000;padding:4px;width:52px;">PORSI</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr style="font-weight:bold;font-style:italic;background:#f8fafc;">
              <td colspan="3" style="border:1.5px solid #000;padding:5px 6px;">JUMLAH TOTAL (ACUAN SHEET 28.c)</td>
              <td style="border:1.5px solid #000;padding:5px 5px;text-align:right;">${rekap.totalItems}</td>
              <td style="border:1.5px solid #000;padding:5px 5px;text-align:right;">${rekap.totalPositiveItems}</td>
              <td style="border:1.5px solid #000;padding:5px 5px;text-align:right;">${rekap.totalVolume.toLocaleString('id-ID')}</td>
              <td style="border:1.5px solid #000;padding:5px 6px;text-align:right;">${rekap.grandTotal === 0 ? '-' : rekap.grandTotal.toLocaleString('id-ID')}</td>
              <td style="border:1.5px solid #000;padding:5px 5px;text-align:right;">${rekap.grandTotal > 0 ? '100.0%' : '0.0%'}</td>
            </tr>
          </tbody>
        </table>

        <p style="font-size:9pt;margin-top:8px;"><strong>Terbilang:</strong> <em>${DB.esc(terbilangAngka(rekap.grandTotal))} Rupiah</em></p>
        ${buildSignatureHtml(cfg, tglUpper)}
      </div>
    `;

    closeRekapModal();
    setTimeout(() => window.print(), 180);
  }

  async function downloadUsulanExcel() {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library ExcelJS belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const info = evaluateStockAlerts();
    const rows = getFilteredAlertRows(info);
    if (rows.length === 0) {
      DB.toast('Tidak ada barang untuk diekspor.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const tglUpper = formatTanggalUpper(new Date());
    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';

    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    const ws = wb.addWorksheet('Usulan Pengadaan', {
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
      { width: 5 },  // A: No
      { width: 22 }, // B: NUSP
      { width: 38 }, // C: Nama
      { width: 10 }, // D: Satuan
      { width: 11 }, // E: Stok
      { width: 11 }, // F: Batas Min
      { width: 12 }, // G: Usulan Beli
      { width: 14 }, // H: Harga
      { width: 17 }  // I: Estimasi
    ];

    const logoId = wb.addImage({ base64: LOGO_SALATIGA_B64, extension: 'png' });
    addKopSuratExcel(ws, logoId, cfg, 9);

    ws.mergeCells('A8:I8');
    ws.getCell('A8').value = 'DAFTAR STOK MENIPIS & USULAN PENGADAAN BARANG';
    ws.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells('A9:I9');
    ws.getCell('A9').value = `Per ${tglUpper} — Batas default: ${info.cfg.defaultMin} unit`;
    ws.getCell('A9').font = { name: 'Arial', size: 9, italic: true };
    ws.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    const headers = ['NO', 'KODE NUSP', 'NAMA BARANG', 'SATUAN', 'STOK SAAT INI', 'BATAS MIN', 'USULAN BELI', 'HARGA/UNIT', 'ESTIMASI (Rp)'];
    ws.getRow(11).height = 18;
    ws.getRow(12).height = 14;
    for (let c = 1; c <= 9; c++) {
      const colL = String.fromCharCode(64 + c);
      ws.mergeCells(`${colL}11:${colL}12`);
      const hc = ws.getCell(11, c);
      hc.value = headers[c - 1];
      hc.font = { name: 'Calibri', size: 10, bold: true };
      hc.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      hc.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      const lb = c === 1 ? { style: 'medium' } : { style: 'thin' };
      const rb = c === 9 ? { style: 'medium' } : { style: 'thin' };
      ws.getCell(11, c).border = { top: { style: 'medium' }, left: lb, right: rb };
      ws.getCell(12, c).border = { bottom: { style: 'medium' }, left: lb, right: rb };
    }

    const startRow = 13;
    const totalRow = startRow + rows.length;
    rows.forEach((item, idx) => {
      const r = startRow + idx;
      const isLast = idx === rows.length - 1;
      ws.getRow(r).height = 18;
      ws.getCell(r, 1).value = idx + 1;
      ws.getCell(r, 2).value = item.brg.kode_sku || '';
      ws.getCell(r, 3).value = item.brg.nama_barang || '';
      ws.getCell(r, 4).value = item.brg.satuan || '';
      ws.getCell(r, 5).value = item.stok;
      ws.getCell(r, 6).value = item.effectiveMin;
      ws.getCell(r, 7).value = item.usulanBeli;
      ws.getCell(r, 8).value = item.harga;
      ws.getCell(r, 9).value = { formula: `G${r}*H${r}`, result: item.estimasiBiaya };

      ws.getCell(r, 1).alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getCell(r, 2).alignment = { horizontal: 'left', vertical: 'middle' };
      ws.getCell(r, 3).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
      ws.getCell(r, 4).alignment = { horizontal: 'center', vertical: 'middle' };
      for (let c = 5; c <= 9; c++) ws.getCell(r, c).alignment = { horizontal: 'right', vertical: 'middle' };

      ws.getCell(r, 5).numFmt = '#,##0';
      ws.getCell(r, 6).numFmt = '#,##0';
      ws.getCell(r, 7).numFmt = '#,##0';
      ws.getCell(r, 8).numFmt = accountingFmt;
      ws.getCell(r, 9).numFmt = accountingFmt;

      for (let c = 1; c <= 9; c++) {
        ws.getCell(r, c).font = { name: 'Calibri', size: 10 };
        ws.getCell(r, c).border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 9 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    const sumUsulan = rows.reduce((s, r) => s + r.usulanBeli, 0);
    const sumBiaya = rows.reduce((s, r) => s + r.estimasiBiaya, 0);
    ws.getRow(totalRow).height = 20;
    ws.mergeCells(`A${totalRow}:F${totalRow}`);
    ws.getCell(totalRow, 1).value = 'JUMLAH TOTAL USULAN PENGADAAN';
    ws.getCell(totalRow, 7).value = { formula: `SUM(G${startRow}:G${totalRow - 1})`, result: sumUsulan };
    ws.getCell(totalRow, 9).value = { formula: `SUM(I${startRow}:I${totalRow - 1})`, result: sumBiaya };
    ws.getCell(totalRow, 7).numFmt = '#,##0';
    ws.getCell(totalRow, 9).numFmt = accountingFmt;

    for (let c = 1; c <= 9; c++) {
      const cell = ws.getCell(totalRow, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.alignment = { horizontal: c >= 7 ? 'right' : 'left', vertical: 'middle' };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 9 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    addSignatureExcel(ws, totalRow + 2, 9, 7, cfg, tglUpper);

    const filename = `USULAN-PENGADAAN-${toLocalDateStr()}.xlsx`;
    await saveWorkbookBlob(wb, filename);
    DB.toast(`File ${filename} berhasil diunduh.`);
  }

  function printUsulan() {
    const info = evaluateStockAlerts();
    const rows = getFilteredAlertRows(info);
    if (rows.length === 0) {
      DB.toast('Tidak ada barang untuk dicetak.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const tglUpper = formatTanggalUpper(new Date());
    const sumUsulan = rows.reduce((s, r) => s + r.usulanBeli, 0);
    const sumBiaya = rows.reduce((s, r) => s + r.estimasiBiaya, 0);

    const rowsHtml = rows
      .map(
        (r, idx) => `
        <tr>
          <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${idx + 1}</td>
          <td style="border:1px solid #000;padding:3px 5px;font-family:monospace;font-size:8pt;">${DB.esc(r.brg.kode_sku || '-')}</td>
          <td style="border:1px solid #000;padding:3px 5px;">${DB.esc(r.brg.nama_barang)}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${DB.esc(r.brg.satuan || '-')}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.stok.toLocaleString('id-ID')}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.effectiveMin.toLocaleString('id-ID')}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;font-weight:bold;">${r.usulanBeli > 0 ? r.usulanBeli.toLocaleString('id-ID') : '-'}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.harga === 0 ? '-' : r.harga.toLocaleString('id-ID')}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${r.estimasiBiaya === 0 ? '-' : r.estimasiBiaya.toLocaleString('id-ID')}</td>
        </tr>`
      )
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <div style="font-family:Arial,sans-serif;font-size:9pt;color:#000;">
        ${buildKopSuratHtml(cfg)}
        <div style="text-align:center;margin-bottom:10px;">
          <div style="font-size:11.5pt;font-weight:bold;text-decoration:underline;">DAFTAR STOK MENIPIS & USULAN PENGADAAN BARANG</div>
          <div style="font-size:8.5pt;font-style:italic;">Per ${DB.esc(tglUpper)} • Batas default: ${info.cfg.defaultMin} unit</div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:8.5pt;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1.5px solid #000;padding:4px;width:28px;">NO</th>
              <th style="border:1.5px solid #000;padding:4px;width:128px;">KODE NUSP</th>
              <th style="border:1.5px solid #000;padding:4px;text-align:left;">NAMA BARANG</th>
              <th style="border:1.5px solid #000;padding:4px;width:54px;">SATUAN</th>
              <th style="border:1.5px solid #000;padding:4px;width:50px;">STOK</th>
              <th style="border:1.5px solid #000;padding:4px;width:50px;">MIN</th>
              <th style="border:1.5px solid #000;padding:4px;width:56px;">USULAN</th>
              <th style="border:1.5px solid #000;padding:4px;width:72px;">HARGA</th>
              <th style="border:1.5px solid #000;padding:4px;width:86px;">ESTIMASI</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr style="font-weight:bold;font-style:italic;background:#f8fafc;">
              <td colspan="6" style="border:1.5px solid #000;padding:4px 6px;">JUMLAH TOTAL USULAN PENGADAAN</td>
              <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${sumUsulan.toLocaleString('id-ID')}</td>
              <td style="border:1.5px solid #000;padding:4px 5px;"></td>
              <td style="border:1.5px solid #000;padding:4px 5px;text-align:right;">${sumBiaya === 0 ? '-' : sumBiaya.toLocaleString('id-ID')}</td>
            </tr>
          </tbody>
        </table>

        ${buildSignatureHtml(cfg, tglUpper)}
      </div>
    `;

    closeAlertModal();
    setTimeout(() => window.print(), 180);
  }

  // ==================== INISIALISASI ====================

  function boot() {
    injectUI();
    renderDashboardWidgets();

    if (window.DB && typeof DB.refreshAll === 'function' && !DB.refreshAll._rekapPatched) {
      const origRefresh = DB.refreshAll.bind(DB);
      const wrapped = function () {
        const res = origRefresh();
        try {
          renderDashboardWidgets();
          if (!document.getElementById('modal-rekap-18')?.classList.contains('hidden')) {
            renderModalRekap();
          }
          if (!document.getElementById('modal-stok-menipis')?.classList.contains('hidden')) {
            renderModalAlert();
          }
        } catch {
          // Jangan ganggu refresh utama bila widget gagal dirender
        }
        return res;
      };
      wrapped._rekapPatched = true;
      DB.refreshAll = wrapped;
    }
  }

  window.RekapStok = {
    openRekapModal,
    openRekapAtSheet,
    closeRekapModal,
    onRekapSourceChange,
    onRekapHideEmpty,
    toggleExpandSheet,
    downloadRekapExcel,
    printRekap,
    openAlertModal,
    closeAlertModal,
    setAlertTab,
    onAlertSearch,
    onAlertSettingChange,
    updateItemMinStock,
    jumpToMasuk,
    jumpToKartu,
    downloadUsulanExcel,
    printUsulan
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
