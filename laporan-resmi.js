(function () {
  // Logo Pemerintah Kota Salatiga (ekstrak langsung dari template BA STOCK OPNAME 2026.xlsx)
  const LOGO_SALATIGA_B64 =
    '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';

  const DEFAULT_OFFICIAL = {
    pemda: 'PEMERINTAH  KOTA  SALATIGA',
    instansiHeader: 'BADAN KESATUAN BANGSA DAN POLITIK',
    alamat: 'Jl. Letjend. Sukowati No. 51 Salatiga Kode Pos 50724  Telp. (0298) 325159',
    kontak: 'Faks. (0298) 325159 Situs http://bakesbangpol.salatiga.go.id',
    emailKop: 'Surat elektronik bakesbangpol@salatiga.go.id',
    kota: 'SALATIGA',
    skNomor: '000.2.3.2/239/2025',
    skTanggal: '30 Juli 2025',
    skTahun: '2026',
    pihak1Nama: 'OVI NUR ANITA SARI, A.Md',
    pihak1Nip: '19840617 200801 1 006',
    pihak1Jabatan: 'Pengurus Barang Pengguna pada Badan Kesatuan Bangsa dan Politik Kota Salatiga',
    pembantuNama: 'ACHMAD TOHA ARIYANTO',
    pembantuNip: '-',
    pihak2Nama: 'ANINDITA SULAKSONO WIDAGDO, SE., MM',
    pihak2Nip: '19800228 200312 1 002',
    pihak2Jabatan: 'Plt. Kepala Badan Kesatuan Bangsa dan Politik Kota Salatiga',
    pihak2JabatanLampiran: 'KEPALA BAKESBANGPOL KOTA SALATIGA'
  };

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

  function getOfficialConfig() {
    const prof = DB.getData().profile || {};
    return { ...DEFAULT_OFFICIAL, ...(prof.baOfficial || {}) };
  }

  // ==================== TERBILANG ANGKA & TANGGAL INDONESIA ====================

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

  function formatTanggalNarasi(isoDate) {
    const d = isoDate ? new Date(isoDate + 'T00:00:00') : new Date();
    const hariArr = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const bulanArr = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const hari = hariArr[d.getDay()];
    const tglKata = terbilangAngka(d.getDate()).toLowerCase();
    const bulan = bulanArr[d.getMonth()];
    const tahunKata = terbilangAngka(d.getFullYear());
    const tglUpper = `${String(d.getDate()).padStart(2, '0')} ${bulan.toUpperCase()} ${d.getFullYear()}`;
    return {
      kalimat: `Pada hari ini ${hari} tanggal ${tglKata} bulan ${bulan} tahun ${tahunKata}`,
      tglUpper
    };
  }

  // ==================== KELOMPOKKAN BARANG KE 18 LAMPIRAN ====================

  function matchLampiranIndex(item) {
    const code = String(item.kode || '').trim();
    const text = `${item.kategori || ''} ${item.uraian || ''}`.toLowerCase();

    for (let i = 0; i < LAMPIRAN_DEFS.length; i++) {
      const def = LAMPIRAN_DEFS[i];
      if (def.prefixes.some((p) => code.startsWith(p))) {
        return i;
      }
    }

    for (let i = 0; i < LAMPIRAN_DEFS.length; i++) {
      const def = LAMPIRAN_DEFS[i];
      if (def.keywords.some((kw) => text.includes(kw))) {
        return i;
      }
    }

    return LAMPIRAN_DEFS.findIndex((d) => d.sheet === '28.c.17.BUKKL');
  }

  function collectReportItems(sourceId) {
    const data = DB.getData();

    if (sourceId === 'STOK_SAAT_INI') {
      return data.barang
        .filter((b) => b.is_active !== false)
        .map((b) => ({
          kode: b.kode_sku || '',
          uraian: b.nama_barang || '',
          satuan: (b.satuan || 'buah').toLowerCase(),
          volume: Number(b.stok_saat_ini || 0),
          harga: Number(b.harga_satuan || 0),
          kategori: b.kategori || ''
        }));
    }

    const details = data.detail_opname.filter((d) => d.sesi_opname_id === sourceId);
    return details.map((d) => {
      const master = data.barang.find((b) => b.id === d.barang_id);
      const vol =
        d.stok_fisik !== null && d.stok_fisik !== undefined
          ? Number(d.stok_fisik)
          : Number(d.stok_sistem || 0);
      return {
        kode: d.kode_sku_snapshot || master?.kode_sku || '',
        uraian: d.nama_barang_snapshot || master?.nama_barang || '',
        satuan: (d.satuan_snapshot || master?.satuan || 'buah').toLowerCase(),
        volume: vol,
        harga: Number(d.harga_satuan_snapshot ?? master?.harga_satuan ?? 0),
        kategori: master?.kategori || ''
      };
    });
  }

  function buildGroupedReport(sourceId, includeZeroStock) {
    const rawItems = collectReportItems(sourceId).filter((it) =>
      includeZeroStock ? true : Number(it.volume) > 0
    );

    const groups = LAMPIRAN_DEFS.map((def) => ({
      ...def,
      items: [],
      totalVolume: 0,
      totalJumlah: 0
    }));

    for (const item of rawItems) {
      const idx = matchLampiranIndex(item);
      const target = groups[idx >= 0 ? idx : 15];
      const jumlah = Number(item.volume) * Number(item.harga);
      target.items.push({ ...item, jumlah });
      target.totalVolume += Number(item.volume);
      target.totalJumlah += jumlah;
    }

    const grandTotal = groups.reduce((acc, g) => acc + g.totalJumlah, 0);
    return { groups, grandTotal, totalItems: rawItems.length };
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Tombol di halaman Stock Opname
    const createSesiBtn = document.querySelector('#page-opname button[onclick*="openSesiModal"]');
    if (createSesiBtn && !document.getElementById('btn-open-ba-resmi')) {
      const wrap = document.createElement('div');
      wrap.className = 'flex flex-wrap gap-2';
      createSesiBtn.parentElement?.insertBefore(wrap, createSesiBtn);

      const baBtn = document.createElement('button');
      baBtn.id = 'btn-open-ba-resmi';
      baBtn.type = 'button';
      baBtn.onclick = () => window.LaporanResmi.openModal();
      baBtn.className =
        'inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg';
      baBtn.innerHTML = '<i data-lucide="file-spreadsheet" class="w-4 h-4"></i> BA & Lampiran 13';

      wrap.appendChild(baBtn);
      wrap.appendChild(createSesiBtn);
    }

    // 2. Modal Ekspor & Cetak BA Stock Opname + Lampiran 13 (lengkap dengan form Pejabat)
    if (!document.getElementById('modal-ba-resmi')) {
      const modal = document.createElement('div');
      modal.id = 'modal-ba-resmi';
      modal.className =
        'no-print hidden fixed inset-0 z-[58] bg-slate-900/75 flex items-center justify-center p-2.5 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-2xl w-full max-h-[94vh] overflow-y-auto p-4 md:p-5 shadow-xl space-y-4">
          <div class="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">BA Stock Opname & Lampiran 13</h3>
              <p class="text-xs text-slate-500">Format resmi Pemkot Salatiga (Logo Kop, Sheet 28.c & 18 Lampiran).</p>
            </div>
            <button type="button" onclick="LaporanResmi.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="space-y-3">
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Sumber Data Persediaan</label>
              <select id="ba-opt-source" onchange="LaporanResmi.updatePreviewInfo()" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"></select>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium text-slate-600 mb-1">Nomor Berita Acara</label>
                <input id="ba-opt-nomor" type="text" placeholder="Contoh: 000.2.3.2/ ... /2026" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-600 mb-1">Tanggal Berita Acara (Per Tanggal)</label>
                <input id="ba-opt-tanggal" type="date" onchange="LaporanResmi.updatePreviewInfo()" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">Keterangan Periode di Narasi Berita Acara</label>
              <input id="ba-opt-periode" type="text" value="Triwulan I (Januari sampai dengan Maret)" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
            </div>

            <!-- Panel Pengaturan Pihak Pertama, Pihak Kedua & Pembantu Pengurus Barang -->
            <details class="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3" open>
              <summary class="text-xs font-bold text-indigo-900 cursor-pointer select-none flex items-center justify-between">
                <span>Pejabat Penanda Tangan (Pihak Kesatu, Pihak Kedua & Pembantu)</span>
                <span class="text-[11px] font-normal text-indigo-700">Klik untuk ubah nama/NIP</span>
              </summary>

              <div class="mt-3 space-y-3 text-xs">
                <div class="p-2.5 bg-white rounded-lg border border-slate-200 space-y-2">
                  <p class="font-bold text-slate-800">1. PIHAK KESATU (Pengurus Barang Pengguna)</p>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Nama Lengkap & Gelar</label>
                      <input id="ba-p1-nama" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">NIP</label>
                      <input id="ba-p1-nip" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div class="sm:col-span-2">
                      <label class="block text-[11px] text-slate-500 mb-0.5">Jabatan di Berita Acara</label>
                      <input id="ba-p1-jabatan" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                  </div>
                </div>

                <div class="p-2.5 bg-white rounded-lg border border-slate-200 space-y-2">
                  <p class="font-bold text-slate-800">2. PIHAK KEDUA (Pengguna Barang / Kepala OPD)</p>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Nama Lengkap & Gelar</label>
                      <input id="ba-p2-nama" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">NIP</label>
                      <input id="ba-p2-nip" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Jabatan di Narasi BA</label>
                      <input id="ba-p2-jabatan" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Judul TTD di Lampiran 13</label>
                      <input id="ba-p2-jabatan-lamp" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                  </div>
                </div>

                <div class="p-2.5 bg-white rounded-lg border border-slate-200 space-y-2">
                  <p class="font-bold text-slate-800">3. Pembantu Pengurus Barang Pengguna (TTD Tiap Lampiran 13)</p>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Nama Lengkap</label>
                      <input id="ba-pembantu-nama" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">NIP (isi "-" jika non-ASN)</label>
                      <input id="ba-pembantu-nip" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                  </div>
                </div>

                <div class="p-2.5 bg-white rounded-lg border border-slate-200 space-y-2">
                  <p class="font-bold text-slate-800">4. Dasar SK Walikota</p>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Nomor SK</label>
                      <input id="ba-sk-nomor" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Tanggal SK</label>
                      <input id="ba-sk-tgl" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                    <div>
                      <label class="block text-[11px] text-slate-500 mb-0.5">Tahun SK</label>
                      <input id="ba-sk-tahun" type="text" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-md" />
                    </div>
                  </div>
                </div>
              </div>
            </details>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label class="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer text-xs">
                <input id="ba-opt-all-sheets" type="checkbox" checked class="mt-0.5 rounded text-indigo-600" />
                <span><strong>Sertakan 18 Sheet Lampiran</strong><br /><span class="text-slate-500">Lengkap seluruh jenis persediaan seperti file asli.</span></span>
              </label>
              <label class="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer text-xs">
                <input id="ba-opt-zero-items" type="checkbox" checked onchange="LaporanResmi.updatePreviewInfo()" class="mt-0.5 rounded text-indigo-600" />
                <span><strong>Tampilkan Barang Saldo 0</strong><br /><span class="text-slate-500">Barang dengan volume 0 tetap tercantum di tabel.</span></span>
              </label>
            </div>

            <div id="ba-preview-summary" class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1"></div>
          </div>

          <div class="flex flex-wrap justify-end gap-2 pt-3 border-t border-slate-200">
            <button type="button" onclick="LaporanResmi.closeModal()" class="px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg">
              Batal
            </button>
            <button type="button" onclick="LaporanResmi.printOfficial()" class="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
              <i data-lucide="printer" class="w-4 h-4"></i> Cetak / Simpan PDF
            </button>
            <button type="button" onclick="LaporanResmi.downloadExcel()" class="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg">
              <i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Unduh Excel (.xlsx)
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function populateFormFromConfig() {
    const cfg = getOfficialConfig();
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v ?? '';
    };
    setVal('ba-p1-nama', cfg.pihak1Nama);
    setVal('ba-p1-nip', cfg.pihak1Nip);
    setVal('ba-p1-jabatan', cfg.pihak1Jabatan);
    setVal('ba-p2-nama', cfg.pihak2Nama);
    setVal('ba-p2-nip', cfg.pihak2Nip);
    setVal('ba-p2-jabatan', cfg.pihak2Jabatan);
    setVal('ba-p2-jabatan-lamp', cfg.pihak2JabatanLampiran);
    setVal('ba-pembantu-nama', cfg.pembantuNama);
    setVal('ba-pembantu-nip', cfg.pembantuNip);
    setVal('ba-sk-nomor', cfg.skNomor);
    setVal('ba-sk-tgl', cfg.skTanggal);
    setVal('ba-sk-tahun', cfg.skTahun);
  }

  function readAndSaveConfigFromForm() {
    const getVal = (id, fallback) => {
      const el = document.getElementById(id);
      const val = el ? el.value.trim() : '';
      return val || fallback;
    };
    const prev = getOfficialConfig();
    const updated = {
      ...prev,
      pihak1Nama: getVal('ba-p1-nama', prev.pihak1Nama),
      pihak1Nip: getVal('ba-p1-nip', prev.pihak1Nip),
      pihak1Jabatan: getVal('ba-p1-jabatan', prev.pihak1Jabatan),
      pihak2Nama: getVal('ba-p2-nama', prev.pihak2Nama),
      pihak2Nip: getVal('ba-p2-nip', prev.pihak2Nip),
      pihak2Jabatan: getVal('ba-p2-jabatan', prev.pihak2Jabatan),
      pihak2JabatanLampiran: getVal('ba-p2-jabatan-lamp', prev.pihak2JabatanLampiran),
      pembantuNama: getVal('ba-pembantu-nama', prev.pembantuNama),
      pembantuNip: getVal('ba-pembantu-nip', prev.pembantuNip),
      skNomor: getVal('ba-sk-nomor', prev.skNomor),
      skTanggal: getVal('ba-sk-tgl', prev.skTanggal),
      skTahun: getVal('ba-sk-tahun', prev.skTahun)
    };
    const data = DB.getData();
    data.profile.baOfficial = updated;
    DB.saveData();
    return updated;
  }

  function openModal() {
    injectUI();
    populateFormFromConfig();

    const data = DB.getData();
    const select = document.getElementById('ba-opt-source');
    const tglInput = document.getElementById('ba-opt-tanggal');

    const sessions = data.sesi_opname.filter((s) => s.status !== 'DRAFT' && s.status !== 'CANCELLED');
    let optionsHtml = `<option value="STOK_SAAT_INI">Saldo Persediaan Sistem Saat Ini (${data.barang.filter((b) => b.is_active !== false).length} item)</option>`;
    for (const s of sessions) {
      optionsHtml += `<option value="${s.id}">Sesi Opname: ${DB.esc(s.kode_sesi)} — ${DB.esc(s.judul_sesi)} (${DB.esc(s.status)})</option>`;
    }
    select.innerHTML = optionsHtml;

    const detailView = document.getElementById('opname-detail-view');
    if (detailView && !detailView.classList.contains('hidden')) {
      const codeEl = document.querySelector('#opname-detail-header span.font-mono');
      const kode = codeEl ? codeEl.textContent.trim() : '';
      const matched = sessions.find((s) => s.kode_sesi === kode);
      if (matched) select.value = matched.id;
    } else if (sessions.length > 0) {
      select.value = sessions[0].id;
    }

    if (!tglInput.value) {
      tglInput.value = new Date().toISOString().slice(0, 10);
    }

    updatePreviewInfo();
    document.getElementById('modal-ba-resmi')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeModal() {
    document.getElementById('modal-ba-resmi')?.classList.add('hidden');
  }

  function updatePreviewInfo() {
    const sourceId = document.getElementById('ba-opt-source')?.value || 'STOK_SAAT_INI';
    const tglStr = document.getElementById('ba-opt-tanggal')?.value || new Date().toISOString().slice(0, 10);
    const includeZero = document.getElementById('ba-opt-zero-items')?.checked ?? true;

    const { groups, grandTotal, totalItems } = buildGroupedReport(sourceId, includeZero);
    const activeGroups = groups.filter((g) => g.items.length > 0).length;
    const tglNarasi = formatTanggalNarasi(tglStr);

    const box = document.getElementById('ba-preview-summary');
    if (box) {
      box.innerHTML = `
        <p><strong>Tanggal Narasi:</strong> ${DB.esc(tglNarasi.kalimat)}</p>
        <p><strong>Cakupan Data:</strong> ${totalItems} jenis barang tersebar di <strong>${activeGroups}</strong> kelompok Lampiran 13.</p>
        <p><strong>Total Nilai Persediaan:</strong> <span class="text-emerald-700 font-bold">${DB.formatRupiah(grandTotal)}</span> (${DB.esc(terbilangAngka(grandTotal))} Rupiah)</p>
      `;
    }
  }

  // ==================== GENERATE EXCEL RESMI (.XLSX DENGAN LOGO & BORDER) ====================

  async function downloadExcel() {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library pembuat Excel berlogo (ExcelJS) belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const cfg = readAndSaveConfigFromForm();
    const sourceId = document.getElementById('ba-opt-source')?.value || 'STOK_SAAT_INI';
    const nomorBa = (document.getElementById('ba-opt-nomor')?.value || '').trim();
    const tglStr = document.getElementById('ba-opt-tanggal')?.value || new Date().toISOString().slice(0, 10);
    const periode = (document.getElementById('ba-opt-periode')?.value || 'Triwulan I (Januari sampai dengan Maret)').trim();
    const includeAllSheets = document.getElementById('ba-opt-all-sheets')?.checked ?? true;
    const includeZero = document.getElementById('ba-opt-zero-items')?.checked ?? true;

    const tglInfo = formatTanggalNarasi(tglStr);
    const { groups, grandTotal } = buildGroupedReport(sourceId, includeZero);
    const chosenGroups = includeAllSheets ? groups : groups.filter((g) => g.items.length > 0);

    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    wb.created = new Date();

    // ==================== 1. SHEET UTAMA: 28.c (BERITA ACARA) ====================
    const wsBa = wb.addWorksheet('28.c', {
      pageSetup: {
        paperSize: 9, // A4
        orientation: 'portrait',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        margins: { left: 0.75, right: 0.5, top: 0.4, bottom: 0.6, header: 0.2, footer: 0.2 }
      }
    });

    wsBa.columns = [
      { width: 4.5 },  // A
      { width: 13.5 }, // B
      { width: 2.5 },  // C
      { width: 14 },   // D
      { width: 10 },   // E
      { width: 10 },   // F
      { width: 10 },   // G
      { width: 14 },   // H
      { width: 12 },   // I
      { width: 12 }    // J
    ];

    // Sisipkan Logo Pemkot Salatiga di kiri kop surat (A1:B5)
    const logoId = wb.addImage({
      base64: LOGO_SALATIGA_B64,
      extension: 'png'
    });
    wsBa.addImage(logoId, {
      tl: { col: 0.15, row: 0.0 },
      ext: { width: 84, height: 120 }
    });

    // Kop Surat Instansi (B1:J5)
    const kopLines = [
      { row: 1, text: cfg.pemda, font: { name: 'Arial', size: 14, bold: false }, height: 20 },
      { row: 2, text: cfg.instansiHeader, font: { name: 'Arial', size: 17, bold: true }, height: 24 },
      { row: 3, text: cfg.alamat, font: { name: 'Arial', size: 11, bold: false }, height: 16 },
      { row: 4, text: cfg.kontak, font: { name: 'Arial', size: 11, bold: false }, height: 16 },
      { row: 5, text: cfg.emailKop, font: { name: 'Arial', size: 11, bold: false }, height: 16 }
    ];
    for (const kl of kopLines) {
      wsBa.mergeCells(`B${kl.row}:J${kl.row}`);
      const c = wsBa.getCell(`B${kl.row}`);
      c.value = kl.text;
      c.font = kl.font;
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      wsBa.getRow(kl.row).height = kl.height;
    }

    // Garis Ganda Bawah Kop Surat (Row 6)
    wsBa.getRow(6).height = 8;
    for (let colIdx = 1; colIdx <= 10; colIdx++) {
      wsBa.getCell(6, colIdx).border = {
        bottom: { style: 'double', color: { argb: 'FF000000' } }
      };
    }

    // Judul & Nomor Berita Acara
    wsBa.mergeCells('A7:J7');
    wsBa.getCell('A7').value = 'BERITA ACARA HASIL OPNAME BARANG';
    wsBa.getCell('A7').font = { name: 'Cambria', size: 12, bold: true, underline: true };
    wsBa.getCell('A7').alignment = { horizontal: 'center', vertical: 'middle' };
    wsBa.getRow(7).height = 20;

    wsBa.mergeCells('A8:J8');
    wsBa.getCell('A8').value = `NOMOR : ${nomorBa}`;
    wsBa.getCell('A8').font = { name: 'Cambria', size: 11 };
    wsBa.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };
    wsBa.getRow(8).height = 18;

    // Kalimat Pembuka Tanggal
    wsBa.mergeCells('A11:J11');
    wsBa.getCell('A11').value = `${tglInfo.kalimat}, kami yang bertanda tangan di bawah ini :`;
    wsBa.getCell('A11').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('A11').alignment = { horizontal: 'justify', vertical: 'middle', wrapText: true };
    wsBa.getRow(11).height = 34;

    // Identitas PIHAK KESATU (Rows 12-15)
    wsBa.getCell('A12').value = '1.';
    wsBa.getCell('A12').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('A12').alignment = { horizontal: 'right', vertical: 'middle' };
    wsBa.getCell('B12').value = 'Nama';
    wsBa.getCell('B12').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('C12').value = ':';
    wsBa.getCell('C12').font = { name: 'Cambria', size: 12 };
    wsBa.mergeCells('D12:J12');
    wsBa.getCell('D12').value = cfg.pihak1Nama;
    wsBa.getCell('D12').font = { name: 'Cambria', size: 12, bold: true };
    wsBa.getRow(12).height = 20;

    wsBa.getCell('B13').value = 'NIP.';
    wsBa.getCell('B13').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('C13').value = ':';
    wsBa.getCell('C13').font = { name: 'Cambria', size: 12 };
    wsBa.mergeCells('D13:J13');
    wsBa.getCell('D13').value = cfg.pihak1Nip;
    wsBa.getCell('D13').font = { name: 'Cambria', size: 12 };
    wsBa.getRow(13).height = 20;

    wsBa.getCell('B14').value = 'Jabatan';
    wsBa.getCell('B14').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('B14').alignment = { vertical: 'top' };
    wsBa.getCell('C14').value = ':';
    wsBa.getCell('C14').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('C14').alignment = { vertical: 'top' };
    wsBa.mergeCells('D14:J14');
    wsBa.getCell('D14').value = cfg.pihak1Jabatan;
    wsBa.getCell('D14').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('D14').alignment = { horizontal: 'justify', vertical: 'top', wrapText: true };
    wsBa.getRow(14).height = 38;

    wsBa.mergeCells('A15:J15');
    wsBa.getCell('A15').value = 'Yang selanjutnya disebut PIHAK KESATU.';
    wsBa.getCell('A15').font = { name: 'Cambria', size: 12 };
    wsBa.getRow(15).height = 22;

    // Identitas PIHAK KEDUA (Rows 16-19)
    wsBa.getCell('A16').value = '2.';
    wsBa.getCell('A16').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('A16').alignment = { horizontal: 'right', vertical: 'middle' };
    wsBa.getCell('B16').value = 'Nama';
    wsBa.getCell('B16').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('C16').value = ':';
    wsBa.getCell('C16').font = { name: 'Cambria', size: 12 };
    wsBa.mergeCells('D16:J16');
    wsBa.getCell('D16').value = cfg.pihak2Nama;
    wsBa.getCell('D16').font = { name: 'Cambria', size: 12, bold: true };
    wsBa.getRow(16).height = 20;

    wsBa.getCell('B17').value = 'NIP.';
    wsBa.getCell('B17').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('C17').value = ':';
    wsBa.getCell('C17').font = { name: 'Cambria', size: 12 };
    wsBa.mergeCells('D17:J17');
    wsBa.getCell('D17').value = cfg.pihak2Nip;
    wsBa.getCell('D17').font = { name: 'Cambria', size: 12 };
    wsBa.getRow(17).height = 20;

    wsBa.getCell('B18').value = 'Jabatan';
    wsBa.getCell('B18').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('B18').alignment = { vertical: 'top' };
    wsBa.getCell('C18').value = ':';
    wsBa.getCell('C18').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('C18').alignment = { vertical: 'top' };
    wsBa.mergeCells('D18:J18');
    wsBa.getCell('D18').value = cfg.pihak2Jabatan;
    wsBa.getCell('D18').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('D18').alignment = { horizontal: 'justify', vertical: 'top', wrapText: true };
    wsBa.getRow(18).height = 34;

    wsBa.mergeCells('A19:J19');
    wsBa.getCell('A19').value = 'Yang selanjutnya disebut PIHAK KEDUA.';
    wsBa.getCell('A19').font = { name: 'Cambria', size: 12 };
    wsBa.getRow(19).height = 22;

    // Paragraf Dasar SK & Nominal Persediaan (Row 21)
    const nominalFormatted = Number(grandTotal || 0).toLocaleString('id-ID');
    const terbilangText = `${terbilangAngka(grandTotal)} Rupiah`;

    wsBa.mergeCells('A21:J21');
    wsBa.getCell('A21').value =
      `Berdasarkan Surat Keputusan Walikota Salatiga Nomor : ${cfg.skNomor} tanggal ${cfg.skTanggal} tentang Pejabat Pengguna Barang, Pejabat Penatausahaan Pengguna Barang, Pengurus Barang Pengguna dan Pembantu Pengurus Barang Pengguna pada Badan Kesatuan Bangsa dan Politik Kota Salatiga Tahun ${cfg.skTahun}, sesuai dengan jabatan dan tugasnya PIHAK KESATU atas perintah PIHAK KEDUA telah mengadakan stock opname atas barang persediaan (barang habis pakai) selama ${periode} dengan jumlah Rp. ${nominalFormatted},- (${terbilangText}). Dengan rincian terlampir.`;
    wsBa.getCell('A21').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('A21').alignment = { horizontal: 'justify', vertical: 'top', wrapText: true };
    wsBa.getRow(21).height = 135;

    // Paragraf Penutup (Row 23)
    wsBa.mergeCells('A23:J23');
    wsBa.getCell('A23').value =
      'Demikian Berita Acara Hasil Stock Opname/Perhitungan Barang Persediaan ini dibuat dengan sesungguhnya dalam rangkap 2 (dua) untuk dapat dipergunakan sebagaimana mestinya.';
    wsBa.getCell('A23').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('A23').alignment = { horizontal: 'justify', vertical: 'top', wrapText: true };
    wsBa.getRow(23).height = 48;

    // Blok Tanda Tangan Berita Acara (Rows 25-31)
    wsBa.mergeCells('B25:D25');
    wsBa.getCell('B25').value = 'PIHAK KEDUA';
    wsBa.getCell('B25').font = { name: 'Cambria', size: 12, bold: true };
    wsBa.getCell('B25').alignment = { horizontal: 'center' };

    wsBa.mergeCells('G25:J25');
    wsBa.getCell('G25').value = 'PIHAK KESATU';
    wsBa.getCell('G25').font = { name: 'Cambria', size: 12, bold: true };
    wsBa.getCell('G25').alignment = { horizontal: 'center' };

    wsBa.mergeCells('B26:D26');
    wsBa.getCell('B26').value = 'Pengguna Barang';
    wsBa.getCell('B26').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('B26').alignment = { horizontal: 'center' };

    wsBa.mergeCells('G26:J26');
    wsBa.getCell('G26').value = 'Pengurus Barang Pengguna';
    wsBa.getCell('G26').font = { name: 'Cambria', size: 12 };
    wsBa.getCell('G26').alignment = { horizontal: 'center' };

    wsBa.getRow(27).height = 18;
    wsBa.getRow(28).height = 18;
    wsBa.getRow(29).height = 18;

    // Nama & NIP Penanda Tangan di C30/C31 dan H30/H31 (dirujuk otomatis oleh semua Lampiran!)
    wsBa.mergeCells('B30:D30');
    wsBa.getCell('C30').value = { formula: 'D16', result: cfg.pihak2Nama };
    wsBa.getCell('C30').font = { name: 'Cambria', size: 11, bold: true, underline: true };
    wsBa.getCell('C30').alignment = { horizontal: 'center' };

    wsBa.mergeCells('G30:J30');
    wsBa.getCell('H30').value = { formula: 'D12', result: cfg.pihak1Nama };
    wsBa.getCell('H30').font = { name: 'Cambria', size: 11, bold: true, underline: true };
    wsBa.getCell('H30').alignment = { horizontal: 'center' };

    wsBa.mergeCells('B31:D31');
    wsBa.getCell('C31').value = { formula: '"NIP. "&D17', result: `NIP. ${cfg.pihak2Nip}` };
    wsBa.getCell('C31').font = { name: 'Cambria', size: 11 };
    wsBa.getCell('C31').alignment = { horizontal: 'center' };

    wsBa.mergeCells('G31:J31');
    wsBa.getCell('H31').value = { formula: '"NIP. "&D13', result: `NIP. ${cfg.pihak1Nip}` };
    wsBa.getCell('H31').font = { name: 'Cambria', size: 11 };
    wsBa.getCell('H31').alignment = { horizontal: 'center' };

    // ==================== 2. 18 SHEET LAMPIRAN 13 (SESUAI TEMPLATE ASLI) ====================
    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';
    const qtyFmt = '#,##0';

    for (const grp of chosenGroups) {
      const ws = wb.addWorksheet(grp.sheet, {
        pageSetup: {
          paperSize: 9, // A4
          orientation: 'portrait',
          fitToPage: true,
          fitToWidth: 1,
          fitToHeight: 0,
          margins: { left: 0.55, right: 0.4, top: 0.5, bottom: 0.6, header: 0.2, footer: 0.2 }
        }
      });

      ws.columns = [
        { width: 5 },   // A: NO
        { width: 22 },  // B: KODE
        { width: 42 },  // C: URAIAN
        { width: 10 },  // D: SATUAN
        { width: 11 },  // E: VOLUME
        { width: 15 },  // F: HARGA/UNIT
        { width: 17 },  // G: JUMLAH
        { width: 16 }   // H: Referensi Tanggal (H4)
      ];

      // Header Lampiran 13
      ws.mergeCells('A1:G1');
      ws.getCell('A1').value = 'LAMPIRAN 13';
      ws.getCell('A1').font = { name: 'Arial Narrow', size: 10, bold: true };
      ws.getCell('A1').alignment = { horizontal: 'right', vertical: 'middle' };

      ws.mergeCells('A3:G3');
      ws.getCell('A3').value = 'DAFTAR STOCK OPNAME';
      ws.getCell('A3').font = { name: 'Arial Narrow', size: 12, bold: true };
      ws.getCell('A3').alignment = { horizontal: 'center', vertical: 'middle' };

      ws.mergeCells('A4:G4');
      ws.getCell('A4').value = `BARANG PERSEDIAAN PADA ${cfg.instansiHeader} ${cfg.pemda.replace(/\s+/g, ' ')}`;
      ws.getCell('A4').font = { name: 'Arial Narrow', size: 12, bold: true };
      ws.getCell('A4').alignment = { horizontal: 'center', vertical: 'middle' };

      // Sel H4 menyimpan tanggal periode (sama persis dengan struktur rumus file asli)
      ws.getCell('H4').value = tglInfo.tglUpper;
      ws.getCell('H4').font = { name: 'Calibri', size: 10, color: { argb: 'FFFFFFFF' } };

      ws.mergeCells('A5:G5');
      ws.getCell('A5').value = { formula: '"Per  "&H4', result: `Per  ${tglInfo.tglUpper}` };
      ws.getCell('A5').font = { name: 'Arial Narrow', size: 10, bold: true };
      ws.getCell('A5').alignment = { horizontal: 'center', vertical: 'middle' };

      ws.mergeCells('A7:G7');
      ws.getCell('A7').value = `JENIS : ${grp.jenis}`;
      ws.getCell('A7').font = { name: 'Arial Narrow', size: 10, bold: true };
      ws.getCell('A7').alignment = { horizontal: 'left', vertical: 'middle' };

      // Header Kolom Tabel (Rows 9-10 merged vertikal, Row 11 nomor kolom 1-7)
      const headers = ['NO', 'KODE', 'URAIAN', 'SATUAN', 'VOLUME', 'HARGA/UNIT', 'JUMLAH'];
      ws.getRow(9).height = 16;
      ws.getRow(10).height = 16;
      ws.getRow(11).height = 16;

      for (let c = 1; c <= 7; c++) {
        const colL = String.fromCharCode(64 + c);
        ws.mergeCells(`${colL}9:${colL}10`);
        const hCell = ws.getCell(9, c);
        hCell.value = headers[c - 1];
        hCell.font = { name: 'Calibri', size: 11, bold: true };
        hCell.alignment = { horizontal: 'center', vertical: 'middle' };

        const borderTop = { style: 'medium', color: { argb: 'FF000000' } };
        const borderBot = { style: 'medium', color: { argb: 'FF000000' } };
        const borderLeft = c === 1 ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'thin', color: { argb: 'FF000000' } };
        const borderRight = c === 7 ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'thin', color: { argb: 'FF000000' } };

        ws.getCell(9, c).border = { top: borderTop, left: borderLeft, right: borderRight };
        ws.getCell(10, c).border = { bottom: borderBot, left: borderLeft, right: borderRight };

        const numCell = ws.getCell(11, c);
        numCell.value = c;
        numCell.font = { name: 'Calibri', size: 10, bold: true };
        numCell.alignment = { horizontal: 'center', vertical: 'middle' };
        numCell.border = { top: borderTop, bottom: borderBot, left: borderLeft, right: borderRight };
      }

      // Baris Data Barang (mulai Row 12)
      const startRow = 12;
      const rowsToWrite =
        grp.items.length > 0
          ? grp.items
          : [{ kode: '', uraian: '', satuan: '', volume: 0, harga: 0, isBlankTemplate: true }];

      rowsToWrite.forEach((it, idx) => {
        const r = startRow + idx;
        const isFirst = idx === 0;
        const isLast = idx === rowsToWrite.length - 1;
        const rowObj = ws.getRow(r);
        rowObj.height = 18;

        const cNo = ws.getCell(r, 1);
        const cKode = ws.getCell(r, 2);
        const cUraian = ws.getCell(r, 3);
        const cSatuan = ws.getCell(r, 4);
        const cVol = ws.getCell(r, 5);
        const cHarga = ws.getCell(r, 6);
        const cJumlah = ws.getCell(r, 7);

        if (it.isBlankTemplate) {
          cNo.value = 1;
          cKode.value = '';
          cUraian.value = '';
          cSatuan.value = '';
          cVol.value = 0;
          cHarga.value = 0;
          cJumlah.value = { formula: `E${r}*F${r}`, result: 0 };
        } else {
          cNo.value = idx === 0 ? 1 : { formula: `A${r - 1}+1`, result: idx + 1 };
          cKode.value = it.kode;
          cUraian.value = it.uraian;
          cSatuan.value = it.satuan;
          cVol.value = Number(it.volume || 0);
          cHarga.value = Number(it.harga || 0);
          cJumlah.value = { formula: `E${r}*F${r}`, result: Number(it.volume || 0) * Number(it.harga || 0) };
        }

        cNo.alignment = { horizontal: 'center', vertical: 'middle' };
        cKode.alignment = { horizontal: 'left', vertical: 'middle' };
        cUraian.alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
        cSatuan.alignment = { horizontal: 'center', vertical: 'middle' };
        cVol.alignment = { horizontal: 'right', vertical: 'middle' };
        cHarga.alignment = { horizontal: 'right', vertical: 'middle' };
        cJumlah.alignment = { horizontal: 'right', vertical: 'middle' };

        cVol.numFmt = qtyFmt;
        cHarga.numFmt = accountingFmt;
        cJumlah.numFmt = accountingFmt;

        for (let c = 1; c <= 7; c++) {
          const cell = ws.getCell(r, c);
          cell.font = { name: 'Calibri', size: 11 };
          cell.border = {
            top: isFirst ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'dotted', color: { argb: 'FF000000' } },
            bottom: isLast ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'dotted', color: { argb: 'FF000000' } },
            left: c === 1 ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'thin', color: { argb: 'FF000000' } },
            right: c === 7 ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'thin', color: { argb: 'FF000000' } }
          };
        }
      });

      const lastItemRow = startRow + rowsToWrite.length - 1;
      const totalRow = lastItemRow + 1;
      ws.getRow(totalRow).height = 19;

      ws.mergeCells(`C${totalRow}:D${totalRow}`);
      ws.getCell(totalRow, 3).value = `JUMLAH ${grp.jenis}`;
      ws.getCell(totalRow, 3).alignment = { horizontal: 'left', vertical: 'middle' };

      ws.getCell(totalRow, 5).value = { formula: `SUM(E${startRow}:E${lastItemRow})`, result: grp.totalVolume };
      ws.getCell(totalRow, 5).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(totalRow, 5).numFmt = qtyFmt;

      ws.getCell(totalRow, 7).value = { formula: `SUM(G${startRow}:G${lastItemRow})`, result: grp.totalJumlah };
      ws.getCell(totalRow, 7).alignment = { horizontal: 'right', vertical: 'middle' };
      ws.getCell(totalRow, 7).numFmt = accountingFmt;

      for (let c = 1; c <= 7; c++) {
        const cell = ws.getCell(totalRow, c);
        cell.font = { name: 'Calibri', size: 11, bold: true, italic: true };
        cell.border = {
          top: { style: 'medium', color: { argb: 'FF000000' } },
          bottom: { style: 'medium', color: { argb: 'FF000000' } },
          left: c === 1 ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'thin', color: { argb: 'FF000000' } },
          right: c === 7 ? { style: 'medium', color: { argb: 'FF000000' } } : { style: 'thin', color: { argb: 'FF000000' } }
        };
      }

      // ==================== BLOK TANDA TANGAN SETIAP LEMBAR KERJA ====================
      const rKota = totalRow + 2;
      const rJab = totalRow + 3;
      const rNama = totalRow + 7;
      const rNip = totalRow + 8;
      const rMengetahui = totalRow + 10;
      const rJabKepala = totalRow + 11;
      const rNamaKepala = totalRow + 15;
      const rNipKepala = totalRow + 16;

      ws.mergeCells(`F${rKota}:G${rKota}`);
      ws.getCell(`F${rKota}`).value = { formula: `"${cfg.kota},  "&H4`, result: `${cfg.kota},  ${tglInfo.tglUpper}` };
      ws.getCell(`F${rKota}`).font = { name: 'Calibri', size: 11 };
      ws.getCell(`F${rKota}`).alignment = { horizontal: 'center' };

      ws.getCell(`C${rJab}`).value = 'PENGURUS BARANG PENGGUNA';
      ws.getCell(`C${rJab}`).font = { name: 'Arial Narrow', size: 10 };
      ws.getCell(`C${rJab}`).alignment = { horizontal: 'center' };

      ws.mergeCells(`F${rJab}:G${rJab}`);
      ws.getCell(`F${rJab}`).value = 'PEMBANTU PENGURUS BARANG PENGGUNA';
      ws.getCell(`F${rJab}`).font = { name: 'Arial Narrow', size: 10 };
      ws.getCell(`F${rJab}`).alignment = { horizontal: 'center' };

      ws.getRow(rJab + 1).height = 16;
      ws.getRow(rJab + 2).height = 16;
      ws.getRow(rJab + 3).height = 16;

      ws.getCell(`C${rNama}`).value = { formula: "'28.c'!H30", result: cfg.pihak1Nama };
      ws.getCell(`C${rNama}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };
      ws.getCell(`C${rNama}`).alignment = { horizontal: 'center' };

      ws.mergeCells(`F${rNama}:G${rNama}`);
      ws.getCell(`F${rNama}`).value = cfg.pembantuNama;
      ws.getCell(`F${rNama}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };
      ws.getCell(`F${rNama}`).alignment = { horizontal: 'center' };

      ws.getCell(`C${rNip}`).value = { formula: "'28.c'!H31", result: `NIP. ${cfg.pihak1Nip}` };
      ws.getCell(`C${rNip}`).font = { name: 'Arial Narrow', size: 10 };
      ws.getCell(`C${rNip}`).alignment = { horizontal: 'center' };

      ws.mergeCells(`F${rNip}:G${rNip}`);
      ws.getCell(`F${rNip}`).value = `NIP. ${cfg.pembantuNip}`;
      ws.getCell(`F${rNip}`).font = { name: 'Arial Narrow', size: 10 };
      ws.getCell(`F${rNip}`).alignment = { horizontal: 'center' };

      ws.mergeCells(`A${rMengetahui}:G${rMengetahui}`);
      ws.getCell(`A${rMengetahui}`).value = 'MENGETAHUI';
      ws.getCell(`A${rMengetahui}`).font = { name: 'Calibri', size: 11 };
      ws.getCell(`A${rMengetahui}`).alignment = { horizontal: 'center' };

      ws.mergeCells(`A${rJabKepala}:G${rJabKepala}`);
      ws.getCell(`A${rJabKepala}`).value = cfg.pihak2JabatanLampiran;
      ws.getCell(`A${rJabKepala}`).font = { name: 'Arial Narrow', size: 10 };
      ws.getCell(`A${rJabKepala}`).alignment = { horizontal: 'center' };

      ws.getRow(rJabKepala + 1).height = 16;
      ws.getRow(rJabKepala + 2).height = 16;
      ws.getRow(rJabKepala + 3).height = 16;

      ws.mergeCells(`A${rNamaKepala}:G${rNamaKepala}`);
      ws.getCell(`A${rNamaKepala}`).value = { formula: "'28.c'!C30", result: cfg.pihak2Nama };
      ws.getCell(`A${rNamaKepala}`).font = { name: 'Arial Narrow', size: 10, bold: true, underline: true };
      ws.getCell(`A${rNamaKepala}`).alignment = { horizontal: 'center' };

      ws.mergeCells(`A${rNipKepala}:G${rNipKepala}`);
      ws.getCell(`A${rNipKepala}`).value = { formula: "'28.c'!C31", result: `NIP. ${cfg.pihak2Nip}` };
      ws.getCell(`A${rNipKepala}`).font = { name: 'Arial Narrow', size: 10 };
      ws.getCell(`A${rNipKepala}`).alignment = { horizontal: 'center' };
    }

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filename = `BA-STOCK-OPNAME-${tglStr}.xlsx`;
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);

    closeModal();
    DB.toast(`File ${filename} berhasil diunduh lengkap dengan Logo & 19 sheet.`);
  }

  // ==================== CETAK RESMI BA + LAMPIRAN 13 (PRINT / PDF) ====================

  function printOfficial() {
    const cfg = readAndSaveConfigFromForm();
    const sourceId = document.getElementById('ba-opt-source')?.value || 'STOK_SAAT_INI';
    const nomorBa = (document.getElementById('ba-opt-nomor')?.value || '').trim();
    const tglStr = document.getElementById('ba-opt-tanggal')?.value || new Date().toISOString().slice(0, 10);
    const periode = (document.getElementById('ba-opt-periode')?.value || 'Triwulan I (Januari sampai dengan Maret)').trim();
    const includeAllSheets = document.getElementById('ba-opt-all-sheets')?.checked ?? true;
    const includeZero = document.getElementById('ba-opt-zero-items')?.checked ?? true;

    const tglInfo = formatTanggalNarasi(tglStr);
    const { groups, grandTotal } = buildGroupedReport(sourceId, includeZero);
    const chosenGroups = includeAllSheets ? groups : groups.filter((g) => g.items.length > 0);
    const nominalFormatted = Number(grandTotal || 0).toLocaleString('id-ID');
    const terbilangText = `${terbilangAngka(grandTotal)} Rupiah`;

    const baPageHtml = `
      <div style="font-family:'Times New Roman',Times,serif;font-size:12pt;line-height:1.45;color:#000;page-break-after:always;">
        <div style="display:flex;align-items:center;gap:14px;border-bottom:4px double #000;padding-bottom:8px;margin-bottom:16px;">
          <img src="data:image/png;base64,${LOGO_SALATIGA_B64}" alt="Logo Pemkot Salatiga" style="width:84px;height:120px;object-fit:contain;flex-shrink:0;margin-top:-7px;" />
          <div style="flex:1;text-align:center;font-family:Arial,sans-serif;">
            <div style="font-size:13pt;letter-spacing:1px;">${DB.esc(cfg.pemda)}</div>
            <div style="font-size:16pt;font-weight:bold;">${DB.esc(cfg.instansiHeader)}</div>
            <div style="font-size:9.5pt;">${DB.esc(cfg.alamat)}</div>
            <div style="font-size:9.5pt;">${DB.esc(cfg.kontak)}</div>
            <div style="font-size:9.5pt;">${DB.esc(cfg.emailKop)}</div>
          </div>
        </div>

        <div style="text-align:center;margin-bottom:16px;">
          <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">BERITA ACARA HASIL OPNAME BARANG</div>
          <div style="font-size:11pt;margin-top:2px;">NOMOR : ${DB.esc(nomorBa || '........................................')}</div>
        </div>

        <p style="text-align:justify;margin-bottom:12px;">
          ${DB.esc(tglInfo.kalimat)}, kami yang bertanda tangan di bawah ini :
        </p>

        <table style="width:100%;border-collapse:collapse;margin-bottom:6px;">
          <tr><td style="width:24px;vertical-align:top;">1.</td><td style="width:90px;">Nama</td><td style="width:14px;">:</td><td><strong>${DB.esc(cfg.pihak1Nama)}</strong></td></tr>
          <tr><td></td><td>NIP.</td><td>:</td><td>${DB.esc(cfg.pihak1Nip)}</td></tr>
          <tr><td></td><td style="vertical-align:top;">Jabatan</td><td style="vertical-align:top;">:</td><td>${DB.esc(cfg.pihak1Jabatan)}</td></tr>
        </table>
        <p style="margin:0 0 12px 24px;">Yang selanjutnya disebut <strong>PIHAK KESATU</strong>.</p>

        <table style="width:100%;border-collapse:collapse;margin-bottom:6px;">
          <tr><td style="width:24px;vertical-align:top;">2.</td><td style="width:90px;">Nama</td><td style="width:14px;">:</td><td><strong>${DB.esc(cfg.pihak2Nama)}</strong></td></tr>
          <tr><td></td><td>NIP.</td><td>:</td><td>${DB.esc(cfg.pihak2Nip)}</td></tr>
          <tr><td></td><td style="vertical-align:top;">Jabatan</td><td style="vertical-align:top;">:</td><td>${DB.esc(cfg.pihak2Jabatan)}</td></tr>
        </table>
        <p style="margin:0 0 14px 24px;">Yang selanjutnya disebut <strong>PIHAK KEDUA</strong>.</p>

        <p style="text-align:justify;margin-bottom:12px;">
          Berdasarkan Surat Keputusan Walikota Salatiga Nomor : ${DB.esc(cfg.skNomor)} tanggal ${DB.esc(cfg.skTanggal)} tentang Pejabat Pengguna Barang, Pejabat Penatausahaan Pengguna Barang, Pengurus Barang Pengguna dan Pembantu Pengurus Barang Pengguna pada Badan Kesatuan Bangsa dan Politik Kota Salatiga Tahun ${DB.esc(cfg.skTahun)}, sesuai dengan jabatan dan tugasnya PIHAK KESATU atas perintah PIHAK KEDUA telah mengadakan stock opname atas barang persediaan (barang habis pakai) selama ${DB.esc(periode)} dengan jumlah <strong>Rp. ${nominalFormatted},-</strong> (<em>${DB.esc(terbilangText)}</em>). Dengan rincian terlampir.
        </p>

        <p style="text-align:justify;margin-bottom:24px;">
          Demikian Berita Acara Hasil Stock Opname/Perhitungan Barang Persediaan ini dibuat dengan sesungguhnya dalam rangkap 2 (dua) untuk dapat dipergunakan sebagaimana mestinya.
        </p>

        <table style="width:100%;text-align:center;margin-top:20px;">
          <tr>
            <td style="width:50%;vertical-align:top;">
              <div><strong>PIHAK KEDUA</strong></div>
              <div>Pengguna Barang</div>
              <div style="height:68px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak2Nama)}</div>
              <div>NIP. ${DB.esc(cfg.pihak2Nip)}</div>
            </td>
            <td style="width:50%;vertical-align:top;">
              <div><strong>PIHAK KESATU</strong></div>
              <div>Pengurus Barang Pengguna</div>
              <div style="height:68px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak1Nama)}</div>
              <div>NIP. ${DB.esc(cfg.pihak1Nip)}</div>
            </td>
          </tr>
        </table>
      </div>
    `;

    const lampiranPagesHtml = chosenGroups
      .map((grp, gIdx) => {
        const rowsHtml =
          grp.items.length > 0
            ? grp.items
                .map(
                  (it, idx) => `
                  <tr>
                    <td style="border:1px solid #000;padding:4px 6px;text-align:center;">${idx + 1}</td>
                    <td style="border:1px solid #000;padding:4px 6px;font-family:monospace;font-size:9.5pt;">${DB.esc(it.kode)}</td>
                    <td style="border:1px solid #000;padding:4px 6px;">${DB.esc(it.uraian)}</td>
                    <td style="border:1px solid #000;padding:4px 6px;text-align:center;">${DB.esc(it.satuan)}</td>
                    <td style="border:1px solid #000;padding:4px 6px;text-align:right;">${Number(it.volume).toLocaleString('id-ID')}</td>
                    <td style="border:1px solid #000;padding:4px 6px;text-align:right;">${Number(it.harga) === 0 ? '-' : Number(it.harga).toLocaleString('id-ID')}</td>
                    <td style="border:1px solid #000;padding:4px 6px;text-align:right;">${Number(it.jumlah) === 0 ? '-' : Number(it.jumlah).toLocaleString('id-ID')}</td>
                  </tr>
                `
                )
                .join('')
            : `
              <tr>
                <td style="border:1px solid #000;padding:4px 6px;text-align:center;">1</td>
                <td style="border:1px solid #000;padding:4px 6px;"></td>
                <td style="border:1px solid #000;padding:4px 6px;"></td>
                <td style="border:1px solid #000;padding:4px 6px;"></td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:right;">0</td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:right;">-</td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:right;">-</td>
              </tr>
            `;

        const isLast = gIdx === chosenGroups.length - 1;
        return `
          <div style="font-family:Arial,sans-serif;font-size:10pt;color:#000;${isLast ? '' : 'page-break-after:always;'}">
            <div style="text-align:right;font-weight:bold;font-size:10pt;margin-bottom:4px;">LAMPIRAN 13</div>
            <div style="text-align:center;font-weight:bold;font-size:11pt;line-height:1.35;margin-bottom:10px;">
              <div>DAFTAR STOCK OPNAME</div>
              <div>BARANG PERSEDIAAN PADA ${DB.esc(cfg.instansiHeader)} ${DB.esc(cfg.pemda.replace(/\s+/g, ' '))}</div>
              <div style="font-size:10pt;">Per  ${DB.esc(tglInfo.tglUpper)}</div>
            </div>

            <div style="font-weight:bold;margin-bottom:6px;">JENIS : ${DB.esc(grp.jenis)}</div>

            <table style="width:100%;border-collapse:collapse;font-size:9.5pt;margin-bottom:14px;">
              <thead>
                <tr>
                  <th style="border:1.5px solid #000;padding:5px;width:32px;">NO</th>
                  <th style="border:1.5px solid #000;padding:5px;width:155px;">KODE</th>
                  <th style="border:1.5px solid #000;padding:5px;">URAIAN</th>
                  <th style="border:1.5px solid #000;padding:5px;width:65px;">SATUAN</th>
                  <th style="border:1.5px solid #000;padding:5px;width:65px;">VOLUME</th>
                  <th style="border:1.5px solid #000;padding:5px;width:95px;">HARGA/UNIT</th>
                  <th style="border:1.5px solid #000;padding:5px;width:105px;">JUMLAH</th>
                </tr>
                <tr style="font-size:8.5pt;">
                  <th style="border:1.5px solid #000;padding:2px;">1</th>
                  <th style="border:1.5px solid #000;padding:2px;">2</th>
                  <th style="border:1.5px solid #000;padding:2px;">3</th>
                  <th style="border:1.5px solid #000;padding:2px;">4</th>
                  <th style="border:1.5px solid #000;padding:2px;">5</th>
                  <th style="border:1.5px solid #000;padding:2px;">6</th>
                  <th style="border:1.5px solid #000;padding:2px;">7</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
                <tr style="font-weight:bold;font-style:italic;">
                  <td style="border:1.5px solid #000;padding:5px 6px;"></td>
                  <td style="border:1.5px solid #000;padding:5px 6px;"></td>
                  <td colspan="2" style="border:1.5px solid #000;padding:5px 6px;text-align:left;">JUMLAH ${DB.esc(grp.jenis)}</td>
                  <td style="border:1.5px solid #000;padding:5px 6px;text-align:right;">${Number(grp.totalVolume).toLocaleString('id-ID')}</td>
                  <td style="border:1.5px solid #000;padding:5px 6px;"></td>
                  <td style="border:1.5px solid #000;padding:5px 6px;text-align:right;">${Number(grp.totalJumlah) === 0 ? '-' : Number(grp.totalJumlah).toLocaleString('id-ID')}</td>
                </tr>
              </tbody>
            </table>

            <table style="width:100%;text-align:center;font-size:9.5pt;margin-top:12px;">
              <tr>
                <td style="width:50%;"></td>
                <td style="width:50%;">${DB.esc(cfg.kota)},  ${DB.esc(tglInfo.tglUpper)}</td>
              </tr>
              <tr>
                <td style="vertical-align:top;padding-top:2px;">
                  <div>PENGURUS BARANG PENGGUNA</div>
                  <div style="height:56px;"></div>
                  <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak1Nama)}</div>
                  <div>NIP. ${DB.esc(cfg.pihak1Nip)}</div>
                </td>
                <td style="vertical-align:top;padding-top:2px;">
                  <div>PEMBANTU PENGURUS BARANG PENGGUNA</div>
                  <div style="height:56px;"></div>
                  <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pembantuNama)}</div>
                  <div>NIP. ${DB.esc(cfg.pembantuNip)}</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" style="padding-top:14px;">
                  <div>MENGETAHUI</div>
                  <div>${DB.esc(cfg.pihak2JabatanLampiran)}</div>
                  <div style="height:56px;"></div>
                  <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak2Nama)}</div>
                  <div>NIP. ${DB.esc(cfg.pihak2Nip)}</div>
                </td>
              </tr>
            </table>
          </div>
        `;
      })
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = baPageHtml + lampiranPagesHtml;

    closeModal();
    setTimeout(() => window.print(), 180);
  }

  window.LaporanResmi = {
    openModal,
    closeModal,
    updatePreviewInfo,
    downloadExcel,
    printOfficial
  };

  document.addEventListener('DOMContentLoaded', injectUI);
})();
