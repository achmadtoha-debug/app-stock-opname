(function () {
  const DEFAULT_OFFICIAL = {
    pemda: 'PEMERINTAH KOTA SALATIGA',
    instansiHeader: 'BADAN KESATUAN BANGSA DAN POLITIK',
    alamat: 'Jl. Letjend. Sukowati No. 51 Salatiga Kode Pos 50724  Telp. (0298) 325159',
    kontak: 'Faks. (0298) 325159 Situs http://bakesbangpol.salatiga.go.id | Surat elektronik bakesbangpol@salatiga.go.id',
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
    pihak2JabatanPendek: 'KEPALA BAKESBANGPOL KOTA SALATIGA'
  };

  // Pemetaan 18 Sheet Lampiran 13 sesuai template BA STOCK OPNAME 2026.xlsx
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

    // 1. Cek kecocokan spesifik berdasarkan Kode NUSP
    for (let i = 0; i < LAMPIRAN_DEFS.length; i++) {
      const def = LAMPIRAN_DEFS[i];
      if (def.prefixes.some((p) => code.startsWith(p))) {
        return i;
      }
    }

    // 2. Cek kecocokan berdasarkan nama kategori / uraian
    for (let i = 0; i < LAMPIRAN_DEFS.length; i++) {
      const def = LAMPIRAN_DEFS[i];
      if (def.keywords.some((kw) => text.includes(kw))) {
        return i;
      }
    }

    // 3. Fallback ke 28.c.17.BUKKL (Kegiatan Kantor Lainnya) agar tidak ada item tertinggal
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
    // 1. Tombol di halaman utama Stock Opname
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

    // 2. Kartu Pengaturan Pejabat & SK Walikota di halaman Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('card-pejabat-resmi')) {
      const cfg = getOfficialConfig();
      const card = document.createElement('form');
      card.id = 'card-pejabat-resmi';
      card.onsubmit = (e) => window.LaporanResmi.saveOfficialConfig(e);
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4';
      card.innerHTML = `
        <div>
          <h3 class="font-semibold text-slate-900">Format Resmi BA Stock Opname & Lampiran 13</h3>
          <p class="text-xs text-slate-500 mt-0.5">Digunakan otomatis saat mengunduh Excel resmi (19 sheet) maupun mencetak Berita Acara.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Alamat Kop Surat</label>
            <input id="ba-alamat" type="text" value="${DB.esc(cfg.alamat)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Kontak / Website / Email Kop</label>
            <input id="ba-kontak" type="text" value="${DB.esc(cfg.kontak)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Nomor SK Walikota</label>
            <input id="ba-sk-nomor" type="text" value="${DB.esc(cfg.skNomor)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Tanggal SK Walikota</label>
            <input id="ba-sk-tgl" type="text" value="${DB.esc(cfg.skTanggal)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Tahun Anggaran SK</label>
            <input id="ba-sk-tahun" type="text" value="${DB.esc(cfg.skTahun)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Pihak Kesatu (Pengurus Barang Pengguna)</label>
            <input id="ba-p1-nama" type="text" value="${DB.esc(cfg.pihak1Nama)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">NIP Pengurus Barang Pengguna</label>
            <input id="ba-p1-nip" type="text" value="${DB.esc(cfg.pihak1Nip)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Pembantu Pengurus Barang Pengguna</label>
            <input id="ba-pembantu-nama" type="text" value="${DB.esc(cfg.pembantuNama)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">NIP Pembantu Pengurus Barang</label>
            <input id="ba-pembantu-nip" type="text" value="${DB.esc(cfg.pembantuNip)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Pihak Kedua (Kepala / Plt. Kepala OPD)</label>
            <input id="ba-p2-nama" type="text" value="${DB.esc(cfg.pihak2Nama)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">NIP Kepala / Plt. Kepala OPD</label>
            <input id="ba-p2-nip" type="text" value="${DB.esc(cfg.pihak2Nip)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
          <div class="md:col-span-2">
            <label class="block text-xs font-medium text-slate-600 mb-1">Jabatan Lengkap Pihak Kedua (di narasi Berita Acara)</label>
            <input id="ba-p2-jabatan" type="text" value="${DB.esc(cfg.pihak2Jabatan)}" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs" />
          </div>
        </div>

        <button type="submit" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg">
          Simpan Pengaturan Berita Acara
        </button>
      `;
      pagePengaturan.appendChild(card);
    }

    // 3. Modal Ekspor & Cetak BA Stock Opname + Lampiran 13
    if (!document.getElementById('modal-ba-resmi')) {
      const modal = document.createElement('div');
      modal.id = 'modal-ba-resmi';
      modal.className =
        'no-print hidden fixed inset-0 z-[58] bg-slate-900/75 flex items-center justify-center p-3 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-5 shadow-xl space-y-4">
          <div class="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">BA Stock Opname & Lampiran 13</h3>
              <p class="text-xs text-slate-500">Format resmi Bakesbangpol Kota Salatiga (Sheet 28.c + 18 Lampiran).</p>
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

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <label class="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer text-xs">
                <input id="ba-opt-all-sheets" type="checkbox" checked class="mt-0.5 rounded text-indigo-600" />
                <span><strong>Sertakan 18 Sheet Lampiran</strong><br /><span class="text-slate-500">Meski saldo 0, tetap muncul lengkap seperti template.</span></span>
              </label>
              <label class="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200 cursor-pointer text-xs">
                <input id="ba-opt-zero-items" type="checkbox" checked class="mt-0.5 rounded text-indigo-600" />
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

  function saveOfficialConfig(event) {
    event.preventDefault();
    const data = DB.getData();
    data.profile.baOfficial = {
      ...getOfficialConfig(),
      alamat: document.getElementById('ba-alamat').value.trim(),
      kontak: document.getElementById('ba-kontak').value.trim(),
      skNomor: document.getElementById('ba-sk-nomor').value.trim(),
      skTanggal: document.getElementById('ba-sk-tgl').value.trim(),
      skTahun: document.getElementById('ba-sk-tahun').value.trim(),
      pihak1Nama: document.getElementById('ba-p1-nama').value.trim(),
      pihak1Nip: document.getElementById('ba-p1-nip').value.trim(),
      pembantuNama: document.getElementById('ba-pembantu-nama').value.trim(),
      pembantuNip: document.getElementById('ba-pembantu-nip').value.trim(),
      pihak2Nama: document.getElementById('ba-p2-nama').value.trim(),
      pihak2Nip: document.getElementById('ba-p2-nip').value.trim(),
      pihak2Jabatan: document.getElementById('ba-p2-jabatan').value.trim()
    };
    DB.saveData();
    DB.toast('Pengaturan pejabat & format Berita Acara berhasil disimpan.');
  }

  function openModal() {
    injectUI();
    const data = DB.getData();
    const select = document.getElementById('ba-opt-source');
    const tglInput = document.getElementById('ba-opt-tanggal');

    const sessions = data.sesi_opname.filter((s) => s.status !== 'DRAFT' && s.status !== 'CANCELLED');
    let optionsHtml = `<option value="STOK_SAAT_INI">Saldo Persediaan Sistem Saat Ini (${data.barang.filter((b) => b.is_active !== false).length} item)</option>`;
    for (const s of sessions) {
      optionsHtml += `<option value="${s.id}">Sesi Opname: ${DB.esc(s.kode_sesi)} — ${DB.esc(s.judul_sesi)} (${DB.esc(s.status)})</option>`;
    }
    select.innerHTML = optionsHtml;

    // Jika sedang membuka detail sesi tertentu, otomatis pilih sesi tersebut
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

  // ==================== GENERATE EXCEL RESMI (.XLSX) ====================

  function downloadExcel() {
    if (typeof XLSX === 'undefined') {
      DB.toast('Library Excel (SheetJS) belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const cfg = getOfficialConfig();
    const sourceId = document.getElementById('ba-opt-source')?.value || 'STOK_SAAT_INI';
    const nomorBa = (document.getElementById('ba-opt-nomor')?.value || '').trim();
    const tglStr = document.getElementById('ba-opt-tanggal')?.value || new Date().toISOString().slice(0, 10);
    const periode = (document.getElementById('ba-opt-periode')?.value || 'Triwulan I (Januari sampai dengan Maret)').trim();
    const includeAllSheets = document.getElementById('ba-opt-all-sheets')?.checked ?? true;
    const includeZero = document.getElementById('ba-opt-zero-items')?.checked ?? true;

    const tglInfo = formatTanggalNarasi(tglStr);
    const { groups, grandTotal } = buildGroupedReport(sourceId, includeZero);
    const chosenGroups = includeAllSheets ? groups : groups.filter((g) => g.items.length > 0);

    const wb = XLSX.utils.book_new();
    const totalCellRefs = [];

    // 1. Buat dulu struktur Lampiran agar tahu alamat sel TOTAL (G{row}) untuk dirujuk di Sheet 28.c
    const lampiranSheets = [];

    for (const grp of chosenGroups) {
      const aoa = [];
      aoa.push(['LAMPIRAN 13', '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['DAFTAR STOCK OPNAME', '', '', '', '', '', '']);
      aoa.push([`BARANG PERSEDIAAN PADA ${cfg.instansiHeader} ${cfg.pemda}`, '', '', '', '', '', '']);
      aoa.push([`Per ${tglInfo.tglUpper}`, '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push([`JENIS : ${grp.jenis}`, '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['NO', 'KODE', 'URAIAN', 'SATUAN', 'VOLUME', 'HARGA/UNIT', 'JUMLAH']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push([1, 2, 3, 4, 5, 6, 7]);

      const startRow = 12; // 1-based Excel row
      const rowsToWrite =
        grp.items.length > 0
          ? grp.items
          : [{ kode: '-', uraian: 'Nihil', satuan: '-', volume: 0, harga: 0 }];

      rowsToWrite.forEach((it, idx) => {
        const excelRow = startRow + idx;
        aoa.push([
          idx + 1,
          it.kode,
          it.uraian,
          it.satuan,
          Number(it.volume || 0),
          Number(it.harga || 0),
          { f: `E${excelRow}*F${excelRow}`, t: 'n' }
        ]);
      });

      const lastItemRow = startRow + rowsToWrite.length - 1;
      const totalRow = lastItemRow + 1;

      aoa.push([
        '',
        '',
        `JUMLAH ${grp.jenis}`,
        '',
        { f: `SUM(E${startRow}:E${lastItemRow})`, t: 'n' },
        '',
        { f: `SUM(G${startRow}:G${lastItemRow})`, t: 'n' }
      ]);

      totalCellRefs.push(`'${grp.sheet}'!G${totalRow}`);

      // Blok Tanda Tangan Lampiran 13
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', `${cfg.kota}, ${tglInfo.tglUpper}`, '']);
      aoa.push(['', '', 'PENGURUS BARANG PENGGUNA', '', '', 'PEMBANTU PENGURUS BARANG PENGGUNA', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['', '', cfg.pihak1Nama, '', '', cfg.pembantuNama, '']);
      aoa.push(['', '', `NIP. ${cfg.pihak1Nip}`, '', '', `NIP. ${cfg.pembantuNip}`, '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['MENGETAHUI', '', '', '', '', '', '']);
      aoa.push([cfg.pihak2JabatanPendek, '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '', '']);
      aoa.push([cfg.pihak2Nama, '', '', '', '', '', '']);
      aoa.push([`NIP. ${cfg.pihak2Nip}`, '', '', '', '', '', '']);

      const ws = XLSX.utils.aoa_to_sheet(aoa);
      const rSign = totalRow + 1; // 0-based index of "SALATIGA, ..."
      ws['!merges'] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 6 } },
        { s: { r: 2, c: 0 }, e: { r: 2, c: 6 } },
        { s: { r: 3, c: 0 }, e: { r: 3, c: 6 } },
        { s: { r: 4, c: 0 }, e: { r: 4, c: 6 } },
        { s: { r: 6, c: 0 }, e: { r: 6, c: 6 } },
        { s: { r: 8, c: 0 }, e: { r: 9, c: 0 } },
        { s: { r: 8, c: 1 }, e: { r: 9, c: 1 } },
        { s: { r: 8, c: 2 }, e: { r: 9, c: 2 } },
        { s: { r: 8, c: 3 }, e: { r: 9, c: 3 } },
        { s: { r: 8, c: 4 }, e: { r: 9, c: 4 } },
        { s: { r: 8, c: 5 }, e: { r: 9, c: 5 } },
        { s: { r: 8, c: 6 }, e: { r: 9, c: 6 } },
        { s: { r: rSign + 8, c: 0 }, e: { r: rSign + 8, c: 6 } },
        { s: { r: rSign + 9, c: 0 }, e: { r: rSign + 9, c: 6 } },
        { s: { r: rSign + 13, c: 0 }, e: { r: rSign + 13, c: 6 } },
        { s: { r: rSign + 14, c: 0 }, e: { r: rSign + 14, c: 6 } }
      ];
      ws['!cols'] = [
        { wch: 5 },
        { wch: 24 },
        { wch: 42 },
        { wch: 11 },
        { wch: 11 },
        { wch: 15 },
        { wch: 17 }
      ];

      lampiranSheets.push({ name: grp.sheet, ws });
    }

    // 2. Buat Sheet Utama: 28.c (BERITA ACARA HASIL OPNAME BARANG)
    const sumFormula = totalCellRefs.length > 0 ? totalCellRefs.join('+') : '0';
    const nominalFormatted = Number(grandTotal || 0).toLocaleString('id-ID');
    const terbilangText = `${terbilangAngka(grandTotal)} Rupiah`;

    const baAoa = [
      ['', cfg.pemda, '', '', '', '', '', '', '', ''],
      ['', cfg.instansiHeader, '', '', '', '', '', '', '', ''],
      ['', cfg.alamat, '', '', '', '', '', '', '', ''],
      ['', cfg.kontak, '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      ['BERITA ACARA HASIL OPNAME BARANG', '', '', '', '', '', '', '', '', ''],
      [`NOMOR : ${nomorBa}`, '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      [`${tglInfo.kalimat}, kami yang bertanda tangan di bawah ini :`, '', '', '', '', '', '', '', '', ''],
      ['1.', 'Nama', ':', cfg.pihak1Nama, '', '', '', '', '', ''],
      ['', 'NIP.', ':', cfg.pihak1Nip, '', '', '', '', '', ''],
      ['', 'Jabatan', ':', cfg.pihak1Jabatan, '', '', '', '', '', ''],
      ['Yang selanjutnya disebut PIHAK KESATU.', '', '', '', '', '', '', '', '', ''],
      ['2.', 'Nama', ':', cfg.pihak2Nama, '', '', '', '', '', ''],
      ['', 'NIP.', ':', cfg.pihak2Nip, '', '', '', '', '', ''],
      ['', 'Jabatan', ':', cfg.pihak2Jabatan, '', '', '', '', '', ''],
      ['Yang selanjutnya disebut PIHAK KEDUA.', '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      [
        `Berdasarkan Surat Keputusan Walikota Salatiga Nomor : ${cfg.skNomor} tanggal ${cfg.skTanggal} tentang Pejabat Pengguna Barang, Pejabat Penatausahaan Pengguna Barang, Pengurus Barang Pengguna dan Pembantu Pengurus Barang Pengguna pada Badan Kesatuan Bangsa dan Politik Kota Salatiga Tahun ${cfg.skTahun}, sesuai dengan jabatan dan tugasnya PIHAK KESATU atas perintah PIHAK KEDUA telah mengadakan stock opname atas barang persediaan (barang habis pakai) selama ${periode} dengan jumlah Rp. ${nominalFormatted},- (${terbilangText}). Dengan rincian terlampir.`,
        '', '', '', '', '', '', '', '', ''
      ],
      ['', 'Rekapitulasi Total Nilai Persediaan (Otomatis dari Lampiran 13):', '', '', '', '', { f: sumFormula, t: 'n' }, '', '', ''],
      [
        'Demikian Berita Acara Hasil Stock Opname/Perhitungan Barang Persediaan ini dibuat dengan sesungguhnya dalam rangkap 2 (dua) untuk dapat dipergunakan sebagaimana mestinya.',
        '', '', '', '', '', '', '', '', ''
      ],
      ['', '', '', '', '', '', '', '', '', ''],
      ['', '', 'PIHAK KEDUA', '', '', '', '', 'PIHAK KESATU', '', ''],
      ['', '', 'Pengguna Barang', '', '', '', '', 'Pengurus Barang Pengguna', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      ['', '', { f: 'D14', t: 's' }, '', '', '', '', { f: 'D10', t: 's' }, '', ''],
      ['', '', { f: '"NIP. "&D15', t: 's' }, '', '', '', '', { f: '"NIP. "&D11', t: 's' }, '', '']
    ];

    const wsBa = XLSX.utils.aoa_to_sheet(baAoa);
    wsBa['!merges'] = [
      { s: { r: 0, c: 1 }, e: { r: 0, c: 9 } },
      { s: { r: 1, c: 1 }, e: { r: 1, c: 9 } },
      { s: { r: 2, c: 1 }, e: { r: 2, c: 9 } },
      { s: { r: 3, c: 1 }, e: { r: 3, c: 9 } },
      { s: { r: 5, c: 0 }, e: { r: 5, c: 9 } },
      { s: { r: 6, c: 0 }, e: { r: 6, c: 9 } },
      { s: { r: 8, c: 0 }, e: { r: 8, c: 9 } },
      { s: { r: 11, c: 3 }, e: { r: 11, c: 9 } },
      { s: { r: 15, c: 3 }, e: { r: 15, c: 9 } },
      { s: { r: 18, c: 0 }, e: { r: 18, c: 9 } },
      { s: { r: 19, c: 1 }, e: { r: 19, c: 5 } },
      { s: { r: 20, c: 0 }, e: { r: 20, c: 9 } }
    ];
    wsBa['!cols'] = [
      { wch: 4 },
      { wch: 10 },
      { wch: 3 },
      { wch: 16 },
      { wch: 10 },
      { wch: 10 },
      { wch: 18 },
      { wch: 16 },
      { wch: 12 },
      { wch: 12 }
    ];

    XLSX.utils.book_append_sheet(wb, wsBa, '28.c');
    for (const s of lampiranSheets) {
      XLSX.utils.book_append_sheet(wb, s.ws, s.name);
    }

    const filename = `BA-STOCK-OPNAME-${tglStr}.xlsx`;
    XLSX.writeFile(wb, filename);
    closeModal();
    DB.toast(`File ${filename} berhasil diunduh (${1 + lampiranSheets.length} sheet).`);
  }

  // ==================== CETAK RESMI BA + LAMPIRAN 13 (PRINT / PDF) ====================

  function printOfficial() {
    const cfg = getOfficialConfig();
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
        <div style="text-align:center;border-bottom:3px double #000;padding-bottom:8px;margin-bottom:16px;">
          <div style="font-size:14pt;font-weight:bold;letter-spacing:0.5px;">${DB.esc(cfg.pemda)}</div>
          <div style="font-size:16pt;font-weight:bold;">${DB.esc(cfg.instansiHeader)}</div>
          <div style="font-size:10pt;">${DB.esc(cfg.alamat)}</div>
          <div style="font-size:9.5pt;">${DB.esc(cfg.kontak)}</div>
        </div>

        <div style="text-align:center;margin-bottom:18px;">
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
              <div>PIHAK KEDUA</div>
              <div>Pengguna Barang</div>
              <div style="height:68px;"></div>
              <div style="font-weight:bold;text-decoration:underline;">${DB.esc(cfg.pihak2Nama)}</div>
              <div>NIP. ${DB.esc(cfg.pihak2Nip)}</div>
            </td>
            <td style="width:50%;vertical-align:top;">
              <div>PIHAK KESATU</div>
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
                    <td style="border:1px solid #000;padding:4px 6px;text-align:right;">${Number(it.harga).toLocaleString('id-ID')}</td>
                    <td style="border:1px solid #000;padding:4px 6px;text-align:right;">${Number(it.jumlah).toLocaleString('id-ID')}</td>
                  </tr>
                `
                )
                .join('')
            : `
              <tr>
                <td style="border:1px solid #000;padding:4px 6px;text-align:center;">1</td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:center;">-</td>
                <td style="border:1px solid #000;padding:4px 6px;font-style:italic;">Nihil</td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:center;">-</td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:right;">0</td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:right;">0</td>
                <td style="border:1px solid #000;padding:4px 6px;text-align:right;">0</td>
              </tr>
            `;

        const isLast = gIdx === chosenGroups.length - 1;
        return `
          <div style="font-family:Arial,sans-serif;font-size:10pt;color:#000;${isLast ? '' : 'page-break-after:always;'}">
            <div style="font-weight:bold;font-size:10pt;margin-bottom:4px;">LAMPIRAN 13 (${DB.esc(grp.sheet)})</div>
            <div style="text-align:center;font-weight:bold;font-size:11pt;line-height:1.35;margin-bottom:10px;">
              <div>DAFTAR STOCK OPNAME</div>
              <div>BARANG PERSEDIAAN PADA ${DB.esc(cfg.instansiHeader)} ${DB.esc(cfg.pemda)}</div>
              <div style="font-weight:normal;font-size:10pt;">Per ${DB.esc(tglInfo.tglUpper)}</div>
            </div>

            <div style="font-weight:bold;margin-bottom:6px;">JENIS : ${DB.esc(grp.jenis)}</div>

            <table style="width:100%;border-collapse:collapse;font-size:9.5pt;margin-bottom:14px;">
              <thead>
                <tr style="background:#f1f5f9;">
                  <th style="border:1px solid #000;padding:5px;width:32px;">NO</th>
                  <th style="border:1px solid #000;padding:5px;width:155px;">KODE</th>
                  <th style="border:1px solid #000;padding:5px;">URAIAN</th>
                  <th style="border:1px solid #000;padding:5px;width:65px;">SATUAN</th>
                  <th style="border:1px solid #000;padding:5px;width:65px;">VOLUME</th>
                  <th style="border:1px solid #000;padding:5px;width:95px;">HARGA/UNIT</th>
                  <th style="border:1px solid #000;padding:5px;width:105px;">JUMLAH</th>
                </tr>
                <tr style="background:#f8fafc;font-size:8.5pt;">
                  <th style="border:1px solid #000;padding:2px;">1</th>
                  <th style="border:1px solid #000;padding:2px;">2</th>
                  <th style="border:1px solid #000;padding:2px;">3</th>
                  <th style="border:1px solid #000;padding:2px;">4</th>
                  <th style="border:1px solid #000;padding:2px;">5</th>
                  <th style="border:1px solid #000;padding:2px;">6</th>
                  <th style="border:1px solid #000;padding:2px;">7</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
                <tr style="font-weight:bold;background:#f8fafc;">
                  <td colspan="4" style="border:1px solid #000;padding:5px 6px;text-align:center;">JUMLAH ${DB.esc(grp.jenis)}</td>
                  <td style="border:1px solid #000;padding:5px 6px;text-align:right;">${Number(grp.totalVolume).toLocaleString('id-ID')}</td>
                  <td style="border:1px solid #000;padding:5px 6px;"></td>
                  <td style="border:1px solid #000;padding:5px 6px;text-align:right;">${Number(grp.totalJumlah).toLocaleString('id-ID')}</td>
                </tr>
              </tbody>
            </table>

            <table style="width:100%;text-align:center;font-size:9.5pt;margin-top:12px;">
              <tr>
                <td style="width:50%;"></td>
                <td style="width:50%;">${DB.esc(cfg.kota)}, ${DB.esc(tglInfo.tglUpper)}</td>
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
                  <div>${DB.esc(cfg.pihak2JabatanPendek)}</div>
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
    saveOfficialConfig,
    downloadExcel,
    printOfficial
  };

  document.addEventListener('DOMContentLoaded', injectUI);
})();
