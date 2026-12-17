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
    pihak1Jabatan: 'Pengurus Barang Pengguna pada Badan Kesatuan Bangsa dan Politik Kota Salatiga',
    pembantuNama: 'ACHMAD TOHA ARIYANTO',
    pembantuNip: '-',
    pihak2Nama: 'ANINDITA SULAKSONO WIDAGDO, SE., MM',
    pihak2Nip: '19800228 200312 1 002',
    pihak2Jabatan: 'Plt. Kepala Badan Kesatuan Bangsa dan Politik Kota Salatiga',
    pihak2JabatanLampiran: 'KEPALA BAKESBANGPOL KOTA SALATIGA'
  };

  const BULAN_PANJANG = [
    'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
    'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
  ];

  const PIN_STORAGE_KEY = 'si_opname_supervisor_pin_v1';

  let activeTab = 'PROSES'; // 'PROSES' | 'ARSIP'
  let selectedArchiveId = '';
  let archiveSubTab = 'SALDO'; // 'SALDO' | 'MUTASI'
  let isRenderingUI = false;

  // ==================== UTILITAS UMUM ====================

  function getOfficialConfig() {
    const prof = DB.getData().profile || {};
    return { ...DEFAULT_OFFICIAL, ...(prof.baOfficial || {}) };
  }

  function ensureArchiveArray(data) {
    if (!Array.isArray(data.arsip_tutup_buku)) {
      data.arsip_tutup_buku = [];
    }
    return data.arsip_tutup_buku;
  }

  function getActiveYear() {
    const prof = DB.getData()?.profile || {};
    const saved = Number(prof.tahun_aktif);
    if (Number.isInteger(saved) && saved >= 2000 && saved <= 2100) {
      return saved;
    }
    return new Date().getFullYear();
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

  function getTxYear(tx, fallbackYear) {
    const raw = tx?.tanggal_transaksi;
    if (!raw) return fallbackYear;
    const d = new Date(raw);
    if (isNaN(d.getTime())) return fallbackYear;
    return d.getFullYear();
  }

  function getSesiYear(sesi, fallbackYear) {
    const candidates = [sesi?.tanggal_opname, sesi?.tanggal_mulai, sesi?.created_at, sesi?.updated_at];
    for (const raw of candidates) {
      if (!raw) continue;
      const d = new Date(raw);
      if (!isNaN(d.getTime())) return d.getFullYear();
    }
    const m = String(sesi?.kode_sesi || '').match(/20\d{2}/);
    if (m) return Number(m[0]);
    return fallbackYear;
  }

  function formatTanggalPendek(iso) {
    if (!iso) return '-';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '-';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }

  function formatTanggalUpper(iso) {
    const d = iso ? new Date(iso) : new Date();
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

  function downloadJsonFile(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function getSelectedPaperSize() {
    const val = document.getElementById('tb-paper-size')?.value || 'FOLIO';
    return val === 'A4' ? 'A4' : 'FOLIO';
  }

  // ==================== KALKULASI PRATINJAU TUTUP BUKU ====================

  function buildClosePreview(closeYear) {
    const data = DB.getData();
    const activeBarang = (data.barang || [])
      .filter((b) => b.is_active !== false)
      .slice()
      .sort((a, b) => String(a.nama_barang || '').localeCompare(String(b.nama_barang || ''), 'id'));

    const allSesi = data.sesi_opname || [];
    const activeFreezeSessions = allSesi.filter((s) => s.status === 'IN_PROGRESS');
    const sessionsToArchive = allSesi.filter(
      (s) => s.status !== 'IN_PROGRESS' && getSesiYear(s, closeYear) <= closeYear
    );
    const sessionIdsToArchive = new Set(sessionsToArchive.map((s) => s.id));
    const detailsToArchive = (data.detail_opname || []).filter((d) =>
      sessionIdsToArchive.has(d.sesi_opname_id)
    );

    const allTx = data.transaksi || [];
    const txToArchive = [];
    const txFuture = [];
    for (const tx of allTx) {
      if (getTxYear(tx, closeYear) <= closeYear) {
        txToArchive.push(tx);
      } else {
        txFuture.push(tx);
      }
    }

    // Jika ada transaksi bertanggal tahun berikutnya, hitung delta per barang agar saldo awal tetap klop
    const futureDeltaByBarang = new Map();
    for (const tx of txFuture) {
      if (!tx.barang_id) continue;
      futureDeltaByBarang.set(
        tx.barang_id,
        (futureDeltaByBarang.get(tx.barang_id) || 0) + getTxDelta(tx)
      );
    }

    const closingItems = activeBarang.map((b) => {
      const currentStok = Number(b.stok_saat_ini || 0);
      const futureDelta = futureDeltaByBarang.get(b.id) || 0;
      const closingStok = currentStok - futureDelta;
      const harga = Number(b.harga_satuan || 0);
      return {
        id: b.id,
        kode_sku: b.kode_sku || '',
        nama_barang: b.nama_barang || '',
        kategori: b.kategori || '',
        satuan: b.satuan || 'Buah',
        lokasi_rak: b.lokasi_rak || '',
        harga_satuan: harga,
        stok_akhir: closingStok,
        stok_saat_ini: currentStok,
        future_delta: futureDelta,
        nilai_akhir: closingStok * harga
      };
    });

    const totalBarangBersaldo = closingItems.filter((x) => x.stok_akhir > 0).length;
    const totalUnit = closingItems.reduce((s, x) => s + Number(x.stok_akhir || 0), 0);
    const totalNilai = closingItems.reduce((s, x) => s + Number(x.nilai_akhir || 0), 0);

    return {
      closeYear,
      nextYear: closeYear + 1,
      activeFreezeSessions,
      closingItems,
      txToArchive,
      txFuture,
      sessionsToArchive,
      detailsToArchive,
      totalBarangAktif: closingItems.length,
      totalBarangBersaldo,
      totalUnit,
      totalNilai
    };
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Lencana Tahun Buku Aktif di Dashboard
    const pageDash = document.getElementById('page-dashboard');
    if (pageDash && !document.getElementById('banner-tahun-buku')) {
      const banner = document.createElement('div');
      banner.id = 'banner-tahun-buku';
      banner.className =
        'mb-4 px-4 py-2.5 rounded-xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2 text-xs shadow-sm';
      const rekapSec = document.getElementById('rekap-dashboard-section');
      if (rekapSec) pageDash.insertBefore(banner, rekapSec);
      else pageDash.appendChild(banner);
    }

    // 2. Tombol Tutup Buku di halaman Stock Opname
    const baBtn = document.getElementById('btn-open-ba-resmi');
    if (baBtn && !document.getElementById('btn-opname-tutup-buku')) {
      const btn = document.createElement('button');
      btn.id = 'btn-opname-tutup-buku';
      btn.type = 'button';
      btn.onclick = () => window.TutupBuku.openModal('PROSES');
      btn.className =
        'inline-flex items-center justify-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="archive" class="w-4 h-4"></i> Tutup Buku';
      baBtn.parentElement?.insertBefore(btn, baBtn);
    }

    // 3. Kartu Tutup Buku & Arsip Tahunan di Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('card-tutup-buku')) {
      const card = document.createElement('div');
      card.id = 'card-tutup-buku';
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3';
      const anchor =
        document.getElementById('card-pin-supervisor') ||
        document.getElementById('card-impor-excel-shortcut') ||
        document.getElementById('cloud-settings-card');
      if (anchor) anchor.insertAdjacentElement('afterend', card);
      else pagePengaturan.appendChild(card);
    }

    // 4. Modal Utama Tutup Buku & Arsip Tahunan
    if (!document.getElementById('modal-tutup-buku')) {
      const modal = document.createElement('div');
      modal.id = 'modal-tutup-buku';
      modal.className =
        'no-print hidden fixed inset-0 z-[62] bg-slate-900/80 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Tutup Buku & Pindah Tahun Anggaran</h3>
              <p class="text-xs text-slate-500">Arsipkan seluruh mutasi tahun berjalan dan jadikan saldo akhir 31 Desember sebagai Saldo Awal 1 Januari tahun berikutnya.</p>
            </div>
            <button type="button" onclick="TutupBuku.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div class="flex flex-wrap gap-2">
              <button id="tb-tab-PROSES" type="button" onclick="TutupBuku.setTab('PROSES')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">
                Proses Tutup Buku
              </button>
              <button id="tb-tab-ARSIP" type="button" onclick="TutupBuku.setTab('ARSIP')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition">
                Arsip Tahun Sebelumnya
              </button>
            </div>
            <div class="flex items-center gap-2 text-xs">
              <label for="tb-paper-size" class="text-slate-600 font-medium">Kertas:</label>
              <select id="tb-paper-size" class="px-2.5 py-1 border border-slate-300 rounded-lg bg-white font-medium text-xs">
                <option value="FOLIO">F4 / Folio (215 × 330 mm)</option>
                <option value="A4">A4 (210 × 297 mm)</option>
              </select>
            </div>
          </div>

          <div id="tb-modal-body" class="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 min-h-[280px]"></div>

          <div id="tb-modal-footer" class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function renderStatusWidgets() {
    if (isRenderingUI) return;
    isRenderingUI = true;
    try {
      injectUI();
      const data = DB.getData();
      const activeYear = getActiveYear();
      const archives = ensureArchiveArray(data);
      const freezeCount = (data.sesi_opname || []).filter((s) => s.status === 'IN_PROGRESS').length;

      const banner = document.getElementById('banner-tahun-buku');
      if (banner) {
        banner.innerHTML = `
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold tracking-wide">TAHUN BUKU ${activeYear}</span>
            <span class="text-slate-300">
              ${archives.length > 0 ? `${archives.length} arsip tahunan tersimpan` : 'Belum ada arsip tutup buku'}
              ${freezeCount > 0 ? ` • <strong class="text-amber-300">${freezeCount} sesi opname masih aktif (freeze)</strong>` : ''}
            </span>
          </div>
          <div class="flex items-center gap-2">
            ${
              archives.length > 0
                ? `<button type="button" onclick="TutupBuku.openModal('ARSIP')" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium">Lihat Arsip</button>`
                : ''
            }
            <button type="button" onclick="TutupBuku.openModal('PROSES')" class="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold">
              Tutup Buku ${activeYear}
            </button>
          </div>
        `;
      }

      const card = document.getElementById('card-tutup-buku');
      if (card) {
        card.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-semibold text-slate-900 flex items-center gap-2">
                <i data-lucide="archive" class="w-4 h-4 text-slate-700"></i>
                Tutup Buku & Pindah Tahun Anggaran
              </h3>
              <p class="text-xs text-slate-500 mt-0.5">
                Tahun buku aktif: <strong>${activeYear}</strong> • Arsip tersimpan: <strong>${archives.length}</strong> tahun.
              </p>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800">Aktif: ${activeYear}</span>
          </div>
          <p class="text-xs text-slate-600">
            Gunakan fitur ini setelah Stock Opname akhir tahun disetujui untuk mengarsipkan seluruh mutasi ${activeYear} dan memindahkan sisa stok per 31 Desember ${activeYear} menjadi Saldo Awal 1 Januari ${activeYear + 1}.
          </p>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="TutupBuku.openModal('PROSES')" class="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
              <i data-lucide="archive" class="w-4 h-4"></i> Tutup Buku ${activeYear} → ${activeYear + 1}
            </button>
            <button type="button" onclick="TutupBuku.openModal('ARSIP')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg">
              <i data-lucide="folder-archive" class="w-4 h-4"></i> Buka Arsip (${archives.length})
            </button>
          </div>
        `;
      }

      if (window.lucide) lucide.createIcons();
    } finally {
      isRenderingUI = false;
    }
  }

  // ==================== MODAL RENDER ====================

  function openModal(tab = 'PROSES') {
    injectUI();
    activeTab = tab === 'ARSIP' ? 'ARSIP' : 'PROSES';
    const archives = ensureArchiveArray(DB.getData());
    if (archives.length > 0 && !archives.some((a) => a.id === selectedArchiveId)) {
      selectedArchiveId = archives[0].id;
    }
    renderModal();
    document.getElementById('modal-tutup-buku')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeModal() {
    document.getElementById('modal-tutup-buku')?.classList.add('hidden');
  }

  function setTab(tab) {
    activeTab = tab === 'ARSIP' ? 'ARSIP' : 'PROSES';
    renderModal();
  }

  function selectArchive(id) {
    selectedArchiveId = id;
    renderModal();
  }

  function setArchiveSubTab(sub) {
    archiveSubTab = sub === 'MUTASI' ? 'MUTASI' : 'SALDO';
    renderModal();
  }

  function renderModal() {
    const body = document.getElementById('tb-modal-body');
    const footer = document.getElementById('tb-modal-footer');
    const tProses = document.getElementById('tb-tab-PROSES');
    const tArsip = document.getElementById('tb-tab-ARSIP');
    if (!body || !footer) return;

    const archives = ensureArchiveArray(DB.getData());
    const activeCls = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white transition';
    const idleCls = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';

    if (tProses) tProses.className = activeTab === 'PROSES' ? activeCls : idleCls;
    if (tArsip) {
      tArsip.textContent = `Arsip Tahun Sebelumnya (${archives.length})`;
      tArsip.className = activeTab === 'ARSIP' ? activeCls : idleCls;
    }

    if (activeTab === 'PROSES') {
      renderProsesTab(body, footer);
    } else {
      renderArsipTab(body, footer);
    }

    if (window.lucide) lucide.createIcons();
  }

  function renderProsesTab(body, footer) {
    const closeYear = getActiveYear();
    const pv = buildClosePreview(closeYear);
    const hasFreeze = pv.activeFreezeSessions.length > 0;
    const expectedPhrase = `TUTUP ${closeYear}`;

    const freezeHtml = hasFreeze
      ? `<div class="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 space-y-1">
          <p class="font-bold">Tidak bisa Tutup Buku — masih ada sesi opname berstatus Freeze Aktif:</p>
          <ul class="list-disc pl-5">
            ${pv.activeFreezeSessions.map((s) => `<li><strong>${DB.esc(s.kode_sesi)}</strong> — ${DB.esc(s.judul_sesi)}</li>`).join('')}
          </ul>
          <p class="text-[11px] pt-0.5">Selesaikan (Setujui) atau Batalkan sesi tersebut di menu <strong>Stock Opname</strong> terlebih dahulu.</p>
        </div>`
      : '';

    const futureHtml =
      pv.txFuture.length > 0
        ? `<div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
            Ditemukan <strong>${pv.txFuture.length} transaksi</strong> bertanggal tahun ${pv.nextYear} atau lebih baru. Transaksi tersebut tetap dipertahankan dan tidak ikut diarsipkan; saldo akhir ${closeYear} otomatis dikurangi delta transaksi tersebut.
          </div>`
        : '';

    const previewRows = pv.closingItems
      .filter((x) => x.stok_akhir !== 0)
      .slice(0, 12)
      .map(
        (it, idx) => `
          <tr class="hover:bg-slate-50">
            <td class="border border-slate-200 px-2 py-1 text-center">${idx + 1}</td>
            <td class="border border-slate-200 px-2 py-1 font-mono text-[10px]">${DB.esc(it.kode_sku)}</td>
            <td class="border border-slate-200 px-2 py-1">${DB.esc(it.nama_barang)}</td>
            <td class="border border-slate-200 px-2 py-1 text-center">${DB.esc(it.satuan)}</td>
            <td class="border border-slate-200 px-2 py-1 text-right font-semibold">${it.stok_akhir.toLocaleString('id-ID')}</td>
            <td class="border border-slate-200 px-2 py-1 text-right">${DB.formatRupiah(it.nilai_akhir)}</td>
          </tr>
        `
      )
      .join('');

    body.innerHTML = `
      <div class="p-3 rounded-xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <p class="text-[11px] text-slate-300 uppercase tracking-wide">Ringkasan Pindah Buku</p>
          <p class="text-base font-bold text-emerald-400">Tahun ${closeYear} → Tahun ${pv.nextYear}</p>
        </div>
        <div class="text-left sm:text-right">
          <p class="text-slate-300 text-[11px]">Total Nilai Saldo Akhir (${closeYear}) / Saldo Awal (${pv.nextYear})</p>
          <p class="text-base font-bold text-white">${DB.formatRupiah(pv.totalNilai)}</p>
          <p class="text-[11px] text-emerald-300 italic">${DB.esc(terbilangAngka(pv.totalNilai))} Rupiah</p>
        </div>
      </div>

      ${freezeHtml}
      ${futureHtml}

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div class="p-2.5 rounded-lg border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500">Barang Aktif (Ber-saldo)</p>
          <p class="text-base font-bold text-slate-900">${pv.totalBarangAktif} <span class="text-xs font-normal text-slate-500">(${pv.totalBarangBersaldo})</span></p>
        </div>
        <div class="p-2.5 rounded-lg border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500">Total Unit Saldo Akhir</p>
          <p class="text-base font-bold text-slate-900">${pv.totalUnit.toLocaleString('id-ID')}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-sky-200 bg-sky-50/50">
          <p class="text-[11px] text-sky-800">Mutasi Diarsipkan</p>
          <p class="text-base font-bold text-sky-900">${pv.txToArchive.length}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-amber-200 bg-amber-50/50">
          <p class="text-[11px] text-amber-800">Sesi Opname Diarsipkan</p>
          <p class="text-base font-bold text-amber-900">${pv.sessionsToArchive.length}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
          <p class="font-bold text-slate-800">Opsi Penutupan Tahun</p>
          <label class="flex items-start gap-2 cursor-pointer">
            <input id="tb-opt-backup" type="checkbox" checked class="mt-0.5 rounded text-slate-900" />
            <span><strong>Unduh cadangan penuh (.json) otomatis</strong><br/><span class="text-slate-500 text-[11px]">Menyimpan seluruh data sebelum reset sebagai arsip aman di komputer.</span></span>
          </label>
          <label class="flex items-start gap-2 cursor-pointer">
            <input id="tb-opt-archive-sesi" type="checkbox" checked class="mt-0.5 rounded text-slate-900" />
            <span><strong>Arsipkan sesi Stock Opname tahun ${closeYear}</strong><br/><span class="text-slate-500 text-[11px]">Daftar sesi tahun ${pv.nextYear} dimulai bersih (riwayat tetap tersimpan di tab Arsip).</span></span>
          </label>
          <div>
            <label class="block text-[11px] font-medium text-slate-600 mb-0.5">Catatan Tutup Buku (opsional)</label>
            <input id="tb-opt-note" type="text" placeholder="Mis. Berdasarkan BA Stock Opname Akhir Tahun ${closeYear}" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white" />
          </div>
        </div>

        <div class="p-3 rounded-xl border border-amber-200 bg-amber-50/50 space-y-2">
          <p class="font-bold text-amber-900">Konfirmasi Keamanan</p>
          <p class="text-[11px] text-amber-900/90 leading-relaxed">
            Setelah dijalankan: mutasi tahun <strong>${closeYear}</strong> dipindahkan ke tab <strong>Arsip</strong>, lalu untuk setiap barang ber-saldo dibuat 1 baris transaksi <code>SALDO-AWAL-${pv.nextYear}</code> bertanggal <strong>1 Januari ${pv.nextYear}</strong>.
            ${isPinEnabled() ? ' Sistem juga akan meminta <strong>PIN Supervisor</strong>.' : ' Disarankan mengaktifkan <strong>PIN Supervisor</strong> untuk keamanan ekstra.'}
          </p>
          <div>
            <label class="block text-[11px] font-semibold text-amber-950 mb-0.5">Ketik <code class="px-1 py-0.5 rounded bg-white border border-amber-300 font-mono">${expectedPhrase}</code> untuk mengaktifkan tombol:</label>
            <input id="tb-confirm-phrase" type="text" oninput="TutupBuku.onConfirmPhraseInput(this.value)" placeholder="${expectedPhrase}" ${hasFreeze ? 'disabled' : ''} class="w-full px-2.5 py-1.5 border border-amber-300 rounded-lg bg-white font-mono text-xs font-bold uppercase" />
          </div>
        </div>
      </div>

      <div class="space-y-1">
        <p class="text-xs font-semibold text-slate-700">Pratinjau Barang yang Akan Menjadi Saldo Awal ${pv.nextYear} (${pv.totalBarangBersaldo} ber-saldo${pv.totalBarangBersaldo > 12 ? ', ditampilkan 12 pertama' : ''}):</p>
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-[11px] border-collapse min-w-[600px]">
            <thead class="bg-slate-100 text-slate-700">
              <tr>
                <th class="border border-slate-200 px-2 py-1.5 w-8">No</th>
                <th class="border border-slate-200 px-2 py-1.5 w-40 text-left">Kode NUSP</th>
                <th class="border border-slate-200 px-2 py-1.5 text-left">Nama Barang</th>
                <th class="border border-slate-200 px-2 py-1.5 w-16">Satuan</th>
                <th class="border border-slate-200 px-2 py-1.5 w-20 text-right">Saldo Awal</th>
                <th class="border border-slate-200 px-2 py-1.5 w-28 text-right">Nilai (Rp)</th>
              </tr>
            </thead>
            <tbody>
              ${previewRows || '<tr><td colspan="6" class="px-3 py-4 text-center text-slate-400 italic">Belum ada barang ber-saldo positif.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    footer.innerHTML = `
      <div class="flex flex-wrap gap-2">
        <button type="button" onclick="TutupBuku.downloadFullBackupNow()" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh Cadangan (.json)
        </button>
      </div>
      <div class="flex flex-wrap justify-end gap-2">
        <button type="button" onclick="TutupBuku.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
          Batal
        </button>
        <button id="btn-tb-execute" type="button" disabled onclick="TutupBuku.requestExecuteClose()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-semibold">
          <i data-lucide="archive" class="w-4 h-4"></i> Eksekusi Tutup Buku ${closeYear}
        </button>
      </div>
    `;
  }

  function onConfirmPhraseInput(val) {
    const closeYear = getActiveYear();
    const pv = buildClosePreview(closeYear);
    const btn = document.getElementById('btn-tb-execute');
    if (!btn) return;
    const match = String(val || '').trim().toUpperCase() === `TUTUP ${closeYear}`;
    btn.disabled = pv.activeFreezeSessions.length > 0 || !match;
  }

  function downloadFullBackupNow() {
    const data = DB.getData();
    const yr = getActiveYear();
    const stamp = new Date().toISOString().slice(0, 10);
    const filename = `BACKUP-SI-OPNAME-TAHUN-${yr}-${stamp}.json`;
    downloadJsonFile(data, filename);
    DB.toast(`Cadangan penuh disimpan: ${filename}`);
  }

  function requestExecuteClose() {
    const closeYear = getActiveYear();
    const pv = buildClosePreview(closeYear);
    if (pv.activeFreezeSessions.length > 0) {
      DB.toast('Selesaikan atau batalkan sesi opname aktif (Freeze) terlebih dahulu.', 'error');
      return;
    }

    const inputVal = (document.getElementById('tb-confirm-phrase')?.value || '').trim().toUpperCase();
    if (inputVal !== `TUTUP ${closeYear}`) {
      DB.toast(`Ketik "TUTUP ${closeYear}" terlebih dahulu.`, 'warning');
      return;
    }

    const doBackup = document.getElementById('tb-opt-backup')?.checked ?? true;
    const archiveSesi = document.getElementById('tb-opt-archive-sesi')?.checked ?? true;
    const note = (document.getElementById('tb-opt-note')?.value || '').trim();

    verifyWithPinIfEnabled(
      `Konfirmasi Tutup Buku ${closeYear}`,
      `Masukkan PIN Supervisor untuk mengarsipkan tahun ${closeYear} dan membuka ${pv.nextYear}.`,
      () => executeClose(closeYear, doBackup, archiveSesi, note)
    );
  }

  function executeClose(closeYear, doBackup, archiveSesi, note) {
    const data = DB.getData();
    const pv = buildClosePreview(closeYear);
    if (pv.activeFreezeSessions.length > 0) {
      DB.toast('Masih ada sesi opname berstatus Freeze Aktif.', 'error');
      return;
    }

    if (doBackup) {
      const stamp = new Date().toISOString().slice(0, 10);
      downloadJsonFile(data, `BACKUP-SEBELUM-TUTUP-BUKU-${closeYear}-${stamp}.json`);
    }

    const nowIso = new Date().toISOString();
    const actor = getActorName();
    const nextYear = closeYear + 1;

    // 1. Bentuk objek arsip
    const archiveEntry = {
      id: DB.uid('arsip'),
      tahun: closeYear,
      next_tahun: nextYear,
      tanggal_tutup: nowIso,
      actor_name: actor,
      catatan: note || `Tutup buku akhir tahun ${closeYear}`,
      total_barang_aktif: pv.totalBarangAktif,
      total_barang_bersaldo: pv.totalBarangBersaldo,
      total_unit: pv.totalUnit,
      total_nilai: pv.totalNilai,
      total_transaksi_arsip: pv.txToArchive.length,
      total_sesi_arsip: archiveSesi ? pv.sessionsToArchive.length : 0,
      saldo_akhir_items: pv.closingItems.map((it) => ({
        id: it.id,
        kode_sku: it.kode_sku,
        nama_barang: it.nama_barang,
        kategori: it.kategori,
        satuan: it.satuan,
        lokasi_rak: it.lokasi_rak,
        harga_satuan: it.harga_satuan,
        stok_akhir: it.stok_akhir,
        nilai_akhir: it.nilai_akhir
      })),
      transaksi: JSON.parse(JSON.stringify(pv.txToArchive)),
      sesi_opname: archiveSesi ? JSON.parse(JSON.stringify(pv.sessionsToArchive)) : [],
      detail_opname: archiveSesi ? JSON.parse(JSON.stringify(pv.detailsToArchive)) : []
    };

    const archives = ensureArchiveArray(data);
    archives.unshift(archiveEntry);

    // 2. Buat transaksi Saldo Awal 1 Januari tahun berikutnya untuk setiap barang ber-saldo positif
    const openingTxList = pv.closingItems
      .filter((it) => Number(it.stok_akhir) > 0)
      .map((it) => ({
        id: DB.uid('trx'),
        barang_id: it.id,
        sesi_opname_id: null,
        jenis_transaksi: 'MASUK',
        jumlah: Number(it.stok_akhir),
        saldo_sebelum: 0,
        saldo_sesudah: Number(it.stok_akhir),
        no_dokumen: `SALDO-AWAL-${nextYear}`,
        keterangan: `Saldo awal pindah buku dari akhir tahun ${closeYear}`,
        actor_name: actor,
        tanggal_transaksi: `${nextYear}-01-01T01:00:00.000Z`
      }));

    // 3. Perbarui transaksi aktif (simpan transaksi tahun >= nextYear + saldo awal)
    data.transaksi = [...pv.txFuture, ...openingTxList];

    // 4. Arsipkan sesi opname selesai bila dicentang
    if (archiveSesi && pv.sessionsToArchive.length > 0) {
      const archivedIds = new Set(pv.sessionsToArchive.map((s) => s.id));
      data.sesi_opname = (data.sesi_opname || []).filter((s) => !archivedIds.has(s.id));
      data.detail_opname = (data.detail_opname || []).filter((d) => !archivedIds.has(d.sesi_opname_id));
    }

    // 5. Majukan tahun buku aktif
    data.profile.tahun_aktif = nextYear;

    DB.saveData();
    DB.refreshAll();

    selectedArchiveId = archiveEntry.id;
    activeTab = 'ARSIP';
    renderModal();
    renderStatusWidgets();
    DB.toast(`Tutup buku ${closeYear} selesai! Tahun aktif sekarang ${nextYear} (${openingTxList.length} saldo awal dibuat).`);
  }

  // ==================== TAB ARSIP & PULIHKAN ====================

  function renderArsipTab(body, footer) {
    const archives = ensureArchiveArray(DB.getData());
    const activeYear = getActiveYear();

    if (archives.length === 0) {
      body.innerHTML = `
        <div class="py-14 text-center text-sm text-slate-400 space-y-2">
          <p class="font-semibold text-slate-500">Belum ada arsip tutup buku.</p>
          <p class="text-xs">Setelah Anda menutup tahun ${activeYear}, seluruh riwayat mutasi dan saldo akhir akan tampil di sini.</p>
        </div>
      `;
      footer.innerHTML = `
        <span class="text-xs text-slate-500">0 arsip tersimpan.</span>
        <button type="button" onclick="TutupBuku.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">Tutup</button>
      `;
      return;
    }

    const selected = archives.find((a) => a.id === selectedArchiveId) || archives[0];
    selectedArchiveId = selected.id;
    const isLatest = archives[0].id === selected.id && selected.next_tahun === activeYear;

    const listBtns = archives
      .map((a) => {
        const active = a.id === selected.id;
        return `
          <button type="button" onclick="TutupBuku.selectArchive('${DB.esc(a.id)}')" class="px-3 py-2 rounded-lg border text-left text-xs transition ${active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}">
            <div class="font-bold">Arsip Tahun ${a.tahun}</div>
            <div class="text-[10px] ${active ? 'text-slate-300' : 'text-slate-500'}">${DB.formatRupiah(a.total_nilai)} • ${a.total_transaksi_arsip} mutasi</div>
          </button>
        `;
      })
      .join('');

    const subSaldoCls = archiveSubTab === 'SALDO'
      ? 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 text-white'
      : 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700';
    const subMutasiCls = archiveSubTab === 'MUTASI'
      ? 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 text-white'
      : 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700';

    let tableHtml = '';
    if (archiveSubTab === 'SALDO') {
      const items = selected.saldo_akhir_items || [];
      tableHtml = `
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-[11px] border-collapse min-w-[660px]">
            <thead class="bg-slate-100 text-slate-700">
              <tr>
                <th class="border border-slate-200 px-2 py-1.5 w-8">No</th>
                <th class="border border-slate-200 px-2 py-1.5 w-36 text-left">Kode NUSP</th>
                <th class="border border-slate-200 px-2 py-1.5 text-left">Nama Barang</th>
                <th class="border border-slate-200 px-2 py-1.5 w-16">Satuan</th>
                <th class="border border-slate-200 px-2 py-1.5 w-16 text-right">Stok Akhir</th>
                <th class="border border-slate-200 px-2 py-1.5 w-24 text-right">Harga/Unit</th>
                <th class="border border-slate-200 px-2 py-1.5 w-28 text-right">Nilai (Rp)</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (it, idx) => `
                  <tr class="hover:bg-slate-50">
                    <td class="border border-slate-200 px-2 py-1 text-center">${idx + 1}</td>
                    <td class="border border-slate-200 px-2 py-1 font-mono text-[10px]">${DB.esc(it.kode_sku)}</td>
                    <td class="border border-slate-200 px-2 py-1">${DB.esc(it.nama_barang)}</td>
                    <td class="border border-slate-200 px-2 py-1 text-center">${DB.esc(it.satuan)}</td>
                    <td class="border border-slate-200 px-2 py-1 text-right font-semibold">${Number(it.stok_akhir).toLocaleString('id-ID')}</td>
                    <td class="border border-slate-200 px-2 py-1 text-right">${DB.formatRupiah(it.harga_satuan)}</td>
                    <td class="border border-slate-200 px-2 py-1 text-right font-semibold">${DB.formatRupiah(it.nilai_akhir)}</td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      const barangMap = new Map((selected.saldo_akhir_items || []).map((b) => [b.id, b]));
      for (const b of DB.getData().barang || []) {
        if (!barangMap.has(b.id)) barangMap.set(b.id, b);
      }
      const txs = (selected.transaksi || [])
        .slice()
        .sort((a, b) => new Date(a.tanggal_transaksi || 0) - new Date(b.tanggal_transaksi || 0));

      tableHtml =
        txs.length === 0
          ? '<div class="py-8 text-center text-xs text-slate-400 italic border border-slate-200 rounded-lg">Tidak ada transaksi pada arsip tahun ini.</div>'
          : `<div class="overflow-x-auto rounded-lg border border-slate-200">
              <table class="w-full text-[11px] border-collapse min-w-[740px]">
                <thead class="bg-slate-100 text-slate-700">
                  <tr>
                    <th class="border border-slate-200 px-2 py-1.5 w-8">No</th>
                    <th class="border border-slate-200 px-2 py-1.5 w-20">Tanggal</th>
                    <th class="border border-slate-200 px-2 py-1.5 w-28 text-left">No. Bukti</th>
                    <th class="border border-slate-200 px-2 py-1.5 text-left">Barang</th>
                    <th class="border border-slate-200 px-2 py-1.5 w-14 text-right">Masuk</th>
                    <th class="border border-slate-200 px-2 py-1.5 w-14 text-right">Keluar</th>
                    <th class="border border-slate-200 px-2 py-1.5 w-14 text-right">Saldo</th>
                    <th class="border border-slate-200 px-2 py-1.5 text-left">Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  ${txs
                    .map((tx, idx) => {
                      const d = getTxDelta(tx);
                      const masuk = d > 0 ? d : 0;
                      const keluar = d < 0 ? Math.abs(d) : 0;
                      const brg = barangMap.get(tx.barang_id);
                      return `
                        <tr class="hover:bg-slate-50">
                          <td class="border border-slate-200 px-2 py-1 text-center">${idx + 1}</td>
                          <td class="border border-slate-200 px-2 py-1 whitespace-nowrap">${DB.esc(formatTanggalPendek(tx.tanggal_transaksi))}</td>
                          <td class="border border-slate-200 px-2 py-1 font-mono text-[10px]">${DB.esc(tx.no_dokumen || '-')}</td>
                          <td class="border border-slate-200 px-2 py-1">${DB.esc(brg ? brg.nama_barang : '-')}</td>
                          <td class="border border-slate-200 px-2 py-1 text-right text-emerald-700">${masuk > 0 ? masuk.toLocaleString('id-ID') : '-'}</td>
                          <td class="border border-slate-200 px-2 py-1 text-right text-red-600">${keluar > 0 ? keluar.toLocaleString('id-ID') : '-'}</td>
                          <td class="border border-slate-200 px-2 py-1 text-right font-semibold">${hasValidNumber(tx.saldo_sesudah) ? Number(tx.saldo_sesudah).toLocaleString('id-ID') : '-'}</td>
                          <td class="border border-slate-200 px-2 py-1">${DB.esc(tx.keterangan || '-')}</td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`;
    }

    body.innerHTML = `
      <div class="flex flex-wrap gap-2">${listBtns}</div>

      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
        <div>
          <p class="font-bold text-slate-900 text-sm">Arsip Tutup Buku Tahun ${selected.tahun}</p>
          <p class="text-slate-600">Ditutup pada: <strong>${DB.esc(formatTanggalPendek(selected.tanggal_tutup))}</strong> oleh <strong>${DB.esc(selected.actor_name || '-')}</strong></p>
          <p class="text-slate-500">Catatan: ${DB.esc(selected.catatan || '-')}</p>
        </div>
        <div class="md:text-right">
          <p class="text-slate-600">Nilai Akhir: <strong class="text-emerald-700 text-sm">${DB.formatRupiah(selected.total_nilai)}</strong></p>
          <p class="text-slate-500">${selected.total_barang_bersaldo} barang ber-saldo • ${selected.total_transaksi_arsip} mutasi • ${selected.total_sesi_arsip || 0} sesi</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex gap-1.5">
          <button type="button" onclick="TutupBuku.setArchiveSubTab('SALDO')" class="${subSaldoCls}">Saldo Akhir (${(selected.saldo_akhir_items || []).length})</button>
          <button type="button" onclick="TutupBuku.setArchiveSubTab('MUTASI')" class="${subMutasiCls}">Riwayat Mutasi (${(selected.transaksi || []).length})</button>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="TutupBuku.downloadArchiveJson('${DB.esc(selected.id)}')" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">JSON</button>
          <button type="button" onclick="TutupBuku.printArchive('${DB.esc(selected.id)}')" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak / PDF
          </button>
          <button type="button" onclick="TutupBuku.downloadArchiveExcel('${DB.esc(selected.id)}')" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
            <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i> Excel (.xlsx)
          </button>
        </div>
      </div>

      ${tableHtml}
    `;

    footer.innerHTML = `
      <div>
        ${
          isLatest
            ? `<button type="button" onclick="TutupBuku.requestRestoreArchive('${DB.esc(selected.id)}')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold">
                <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Batalkan & Pulihkan Tahun ${selected.tahun}
               </button>`
            : '<span class="text-xs text-slate-400">Hanya arsip tahun terakhir yang dapat dipulihkan langsung.</span>'
        }
      </div>
      <button type="button" onclick="TutupBuku.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
        Tutup
      </button>
    `;
  }

  function downloadArchiveJson(archiveId) {
    const arsip = ensureArchiveArray(DB.getData()).find((a) => a.id === archiveId);
    if (!arsip) return;
    downloadJsonFile(arsip, `ARSIP-TUTUP-BUKU-${arsip.tahun}.json`);
    DB.toast(`File ARSIP-TUTUP-BUKU-${arsip.tahun}.json diunduh.`);
  }

  function requestRestoreArchive(archiveId) {
    const archives = ensureArchiveArray(DB.getData());
    const arsip = archives.find((a) => a.id === archiveId);
    if (!arsip) return;

    verifyWithPinIfEnabled(
      `Pulihkan Tutup Buku ${arsip.tahun}`,
      `Masukkan PIN Supervisor untuk mengembalikan transaksi tahun ${arsip.tahun}.`,
      () => {
        if (!confirm(`Batalkan tutup buku tahun ${arsip.tahun} dan kembalikan semua mutasi & sesi opname ke data aktif? (Transaksi Saldo Awal ${arsip.next_tahun} yang dibuat otomatis akan dihapus, sedangkan transaksi baru lainnya tetap aman.)`)) {
          return;
        }
        executeRestore(arsip);
      }
    );
  }

  function executeRestore(arsip) {
    const data = DB.getData();
    const openingDoc = `SALDO-AWAL-${arsip.next_tahun}`;

    // Hapus transaksi saldo awal yang otomatis dibuat tutup buku tersebut
    const keptTx = (data.transaksi || []).filter((t) => t.no_dokumen !== openingDoc);
    const existingTxIds = new Set(keptTx.map((t) => t.id));
    const restoredTx = (arsip.transaksi || []).filter((t) => !existingTxIds.has(t.id));
    data.transaksi = [...keptTx, ...restoredTx].sort(
      (a, b) => new Date(b.tanggal_transaksi || 0) - new Date(a.tanggal_transaksi || 0)
    );

    // Pulihkan sesi & detail opname
    const existingSesiIds = new Set((data.sesi_opname || []).map((s) => s.id));
    const restoredSesi = (arsip.sesi_opname || []).filter((s) => !existingSesiIds.has(s.id));
    data.sesi_opname = [...restoredSesi, ...(data.sesi_opname || [])];

    const existingDetIds = new Set((data.detail_opname || []).map((d) => `${d.sesi_opname_id}|${d.barang_id}`));
    const restoredDet = (arsip.detail_opname || []).filter(
      (d) => !existingDetIds.has(`${d.sesi_opname_id}|${d.barang_id}`)
    );
    data.detail_opname = [...restoredDet, ...(data.detail_opname || [])];

    // Kembalikan tahun aktif & hapus entri arsip
    data.profile.tahun_aktif = arsip.tahun;
    data.arsip_tutup_buku = ensureArchiveArray(data).filter((a) => a.id !== arsip.id);

    DB.saveData();
    DB.refreshAll();
    activeTab = 'PROSES';
    renderModal();
    renderStatusWidgets();
    DB.toast(`Tutup buku ${arsip.tahun} dibatalkan. Data mutasi berhasil dipulihkan.`);
  }

  // ==================== EKSPOR EXCEL & CETAK ARSIP ====================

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

  async function downloadArchiveExcel(archiveId) {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library ExcelJS belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const arsip = ensureArchiveArray(DB.getData()).find((a) => a.id === archiveId);
    if (!arsip) return;

    const cfg = getOfficialConfig();
    const paperSize = getSelectedPaperSize() === 'A4' ? 9 : 14; // 14 = Folio / F4
    const accountingFmt = '_-* #,##0_-;\\-* #,##0_-;_-* "-"_-;_-@_-';

    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    const logoId = wb.addImage({ base64: LOGO_SALATIGA_B64, extension: 'png' });

    // Sheet 1: Saldo Akhir Tahun (Acuan Saldo Awal Tahun Berikutnya)
    const ws1 = wb.addWorksheet(`Saldo Akhir ${arsip.tahun}`, {
      pageSetup: {
        paperSize,
        orientation: 'portrait',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        margins: { left: 0.45, right: 0.4, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.2 }
      }
    });
    ws1.columns = [
      { width: 5 },  // A: No
      { width: 22 }, // B: NUSP
      { width: 38 }, // C: Nama
      { width: 24 }, // D: Kategori
      { width: 10 }, // E: Satuan
      { width: 11 }, // F: Stok Akhir
      { width: 14 }, // G: Harga
      { width: 17 }  // H: Nilai
    ];

    addKopSuratExcel(ws1, logoId, cfg, 8);
    ws1.mergeCells('A8:H8');
    ws1.getCell('A8').value = `BERITA & DAFTAR SALDO AKHIR TUTUP BUKU TAHUN ${arsip.tahun}`;
    ws1.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws1.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };

    ws1.mergeCells('A9:H9');
    ws1.getCell('A9').value = `Per 31 Desember ${arsip.tahun} (Menjadi Saldo Awal 1 Januari ${arsip.next_tahun})`;
    ws1.getCell('A9').font = { name: 'Arial', size: 10, italic: true };
    ws1.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    const h1 = ['NO', 'KODE NUSP', 'URAIAN / NAMA BARANG', 'KELOMPOK / KATEGORI', 'SATUAN', 'STOK AKHIR', 'HARGA/UNIT', 'JUMLAH (Rp)'];
    ws1.getRow(11).height = 22;
    for (let c = 1; c <= 8; c++) {
      const cell = ws1.getCell(11, c);
      cell.value = h1[c - 1];
      cell.font = { name: 'Calibri', size: 10, bold: true };
      cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 8 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    const items = arsip.saldo_akhir_items || [];
    const start1 = 12;
    const end1 = Math.max(start1, start1 + items.length - 1);
    items.forEach((it, idx) => {
      const r = start1 + idx;
      const isLast = idx === items.length - 1;
      ws1.getRow(r).height = 18;
      ws1.getCell(r, 1).value = idx + 1;
      ws1.getCell(r, 2).value = it.kode_sku || '';
      ws1.getCell(r, 3).value = it.nama_barang || '';
      ws1.getCell(r, 4).value = it.kategori || '';
      ws1.getCell(r, 5).value = it.satuan || '';
      ws1.getCell(r, 6).value = Number(it.stok_akhir || 0);
      ws1.getCell(r, 7).value = Number(it.harga_satuan || 0);
      ws1.getCell(r, 8).value = { formula: `F${r}*G${r}`, result: Number(it.nilai_akhir || 0) };

      ws1.getCell(r, 1).alignment = { horizontal: 'center', vertical: 'middle' };
      ws1.getCell(r, 2).alignment = { horizontal: 'left', vertical: 'middle' };
      ws1.getCell(r, 3).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
      ws1.getCell(r, 4).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
      ws1.getCell(r, 5).alignment = { horizontal: 'center', vertical: 'middle' };
      ws1.getCell(r, 6).alignment = { horizontal: 'right', vertical: 'middle' };
      ws1.getCell(r, 7).alignment = { horizontal: 'right', vertical: 'middle' };
      ws1.getCell(r, 8).alignment = { horizontal: 'right', vertical: 'middle' };
      ws1.getCell(r, 6).numFmt = '#,##0';
      ws1.getCell(r, 7).numFmt = accountingFmt;
      ws1.getCell(r, 8).numFmt = accountingFmt;

      for (let c = 1; c <= 8; c++) {
        ws1.getCell(r, c).font = { name: 'Calibri', size: 10 };
        ws1.getCell(r, c).border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 8 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    const tot1 = items.length > 0 ? end1 + 1 : start1 + 1;
    ws1.getRow(tot1).height = 20;
    ws1.mergeCells(`A${tot1}:E${tot1}`);
    ws1.getCell(tot1, 1).value = `JUMLAH SALDO AKHIR TAHUN ${arsip.tahun}`;
    ws1.getCell(tot1, 6).value = items.length > 0 ? { formula: `SUM(F${start1}:F${end1})`, result: arsip.total_unit } : 0;
    ws1.getCell(tot1, 8).value = items.length > 0 ? { formula: `SUM(H${start1}:H${end1})`, result: arsip.total_nilai } : 0;
    ws1.getCell(tot1, 6).numFmt = '#,##0';
    ws1.getCell(tot1, 8).numFmt = accountingFmt;
    for (let c = 1; c <= 8; c++) {
      const cell = ws1.getCell(tot1, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.alignment = { horizontal: c >= 6 ? 'right' : 'left', vertical: 'middle' };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 8 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    ws1.mergeCells(`A${tot1 + 1}:H${tot1 + 1}`);
    ws1.getCell(`A${tot1 + 1}`).value = `Terbilang: ${terbilangAngka(arsip.total_nilai)} Rupiah`;
    ws1.getCell(`A${tot1 + 1}`).font = { name: 'Calibri', size: 10, italic: true, bold: true };
    addSignatureExcel(ws1, tot1 + 3, 8, 6, cfg, `31 DESEMBER ${arsip.tahun}`);

    // Sheet 2: Riwayat Mutasi Arsip
    const ws2 = wb.addWorksheet(`Mutasi ${arsip.tahun}`, {
      pageSetup: {
        paperSize,
        orientation: 'landscape',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
        margins: { left: 0.4, right: 0.4, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.2 }
      }
    });
    ws2.columns = [
      { width: 5 },  // A: No
      { width: 13 }, // B: Tanggal
      { width: 18 }, // C: No Bukti
      { width: 22 }, // D: Kode NUSP
      { width: 32 }, // E: Nama Barang
      { width: 11 }, // F: Jenis
      { width: 10 }, // G: Masuk
      { width: 10 }, // H: Keluar
      { width: 11 }, // I: Saldo
      { width: 30 }  // J: Keterangan
    ];
    addKopSuratExcel(ws2, logoId, cfg, 10);
    ws2.mergeCells('A8:J8');
    ws2.getCell('A8').value = `ARSIP RIWAYAT MUTASI BARANG TAHUN ${arsip.tahun}`;
    ws2.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws2.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };

    const h2 = ['NO', 'TANGGAL', 'NO. BUKTI', 'KODE NUSP', 'NAMA BARANG', 'JENIS', 'MASUK', 'KELUAR', 'SALDO', 'KETERANGAN / PETUGAS'];
    ws2.getRow(10).height = 22;
    for (let c = 1; c <= 10; c++) {
      const cell = ws2.getCell(10, c);
      cell.value = h2[c - 1];
      cell.font = { name: 'Calibri', size: 10, bold: true };
      cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 10 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    const brgMap = new Map(items.map((b) => [b.id, b]));
    for (const b of DB.getData().barang || []) {
      if (!brgMap.has(b.id)) brgMap.set(b.id, b);
    }
    const txs = (arsip.transaksi || [])
      .slice()
      .sort((a, b) => new Date(a.tanggal_transaksi || 0) - new Date(b.tanggal_transaksi || 0));

    let sumMasuk = 0;
    let sumKeluar = 0;
    const start2 = 11;
    txs.forEach((tx, idx) => {
      const r = start2 + idx;
      const isLast = idx === txs.length - 1;
      const d = getTxDelta(tx);
      const masuk = d > 0 ? d : 0;
      const keluar = d < 0 ? Math.abs(d) : 0;
      sumMasuk += masuk;
      sumKeluar += keluar;
      const brg = brgMap.get(tx.barang_id);
      const ketFull = [tx.keterangan || '', tx.actor_name ? `(${tx.actor_name})` : ''].filter(Boolean).join(' ');

      ws2.getRow(r).height = 17;
      ws2.getCell(r, 1).value = idx + 1;
      ws2.getCell(r, 2).value = formatTanggalPendek(tx.tanggal_transaksi);
      ws2.getCell(r, 3).value = tx.no_dokumen || '-';
      ws2.getCell(r, 4).value = brg?.kode_sku || '-';
      ws2.getCell(r, 5).value = brg?.nama_barang || '-';
      ws2.getCell(r, 6).value = tx.jenis_transaksi || '-';
      ws2.getCell(r, 7).value = masuk;
      ws2.getCell(r, 8).value = keluar;
      ws2.getCell(r, 9).value = hasValidNumber(tx.saldo_sesudah) ? Number(tx.saldo_sesudah) : '';
      ws2.getCell(r, 10).value = ketFull || '-';

      ws2.getCell(r, 7).numFmt = '#,##0;-#,##0;"-"';
      ws2.getCell(r, 8).numFmt = '#,##0;-#,##0;"-"';
      ws2.getCell(r, 9).numFmt = '#,##0';

      for (let c = 1; c <= 10; c++) {
        const cell = ws2.getCell(r, c);
        cell.font = { name: 'Calibri', size: 9.5 };
        cell.alignment = {
          horizontal: c === 1 || c === 2 || c === 6 ? 'center' : c >= 7 && c <= 9 ? 'right' : 'left',
          vertical: 'middle',
          wrapText: c === 5 || c === 10
        };
        cell.border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 10 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    const tot2 = txs.length > 0 ? start2 + txs.length : start2 + 1;
    ws2.getRow(tot2).height = 20;
    ws2.mergeCells(`A${tot2}:F${tot2}`);
    ws2.getCell(tot2, 1).value = `JUMLAH MUTASI TAHUN ${arsip.tahun}`;
    ws2.getCell(tot2, 7).value = txs.length > 0 ? { formula: `SUM(G${start2}:G${tot2 - 1})`, result: sumMasuk } : 0;
    ws2.getCell(tot2, 8).value = txs.length > 0 ? { formula: `SUM(H${start2}:H${tot2 - 1})`, result: sumKeluar } : 0;
    ws2.getCell(tot2, 7).numFmt = '#,##0';
    ws2.getCell(tot2, 8).numFmt = '#,##0';
    for (let c = 1; c <= 10; c++) {
      const cell = ws2.getCell(tot2, c);
      cell.font = { name: 'Calibri', size: 10, bold: true, italic: true };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF8FAFC' } };
      cell.alignment = { horizontal: c >= 7 && c <= 8 ? 'right' : 'left', vertical: 'middle' };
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
    const filename = `ARSIP-TUTUP-BUKU-${arsip.tahun}.xlsx`;
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    DB.toast(`File ${filename} berhasil diunduh (kertas ${paperSize === 14 ? 'F4/Folio' : 'A4'}).`);
  }

  function printArchive(archiveId) {
    const arsip = ensureArchiveArray(DB.getData()).find((a) => a.id === archiveId);
    if (!arsip) return;

    const cfg = getOfficialConfig();
    const paper = getSelectedPaperSize();
    const items = arsip.saldo_akhir_items || [];
    const rowsHtml = items
      .map(
        (it, idx) => `
          <tr>
            <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${idx + 1}</td>
            <td style="border:1px solid #000;padding:3px 5px;font-family:monospace;font-size:8pt;">${DB.esc(it.kode_sku)}</td>
            <td style="border:1px solid #000;padding:3px 5px;">${DB.esc(it.nama_barang)}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${DB.esc(it.satuan)}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${Number(it.stok_akhir).toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${Number(it.harga_satuan) === 0 ? '-' : Number(it.harga_satuan).toLocaleString('id-ID')}</td>
            <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${Number(it.nilai_akhir) === 0 ? '-' : Number(it.nilai_akhir).toLocaleString('id-ID')}</td>
          </tr>
        `
      )
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <style>@page { size: ${paper === 'FOLIO' ? '215mm 330mm' : 'A4'} portrait; margin: 12mm; }</style>
      <div style="font-family:Arial,sans-serif;font-size:9.5pt;color:#000;">
        <div style="display:flex;align-items:center;gap:14px;border-bottom:4px double #000;padding-bottom:8px;margin-bottom:14px;">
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
          <div style="font-size:11.5pt;font-weight:bold;text-decoration:underline;">DAFTAR SALDO AKHIR TUTUP BUKU TAHUN ${arsip.tahun}</div>
          <div style="font-size:9pt;font-style:italic;">Per 31 Desember ${arsip.tahun} (Menjadi Saldo Awal 1 Januari ${arsip.next_tahun})</div>
        </div>

        <p style="font-size:8.5pt;margin-bottom:8px;">
          Ditutup pada: <strong>${DB.esc(formatTanggalPendek(arsip.tanggal_tutup))}</strong> • Petugas: <strong>${DB.esc(arsip.actor_name || '-')}</strong> • Jumlah Mutasi Diarsipkan: <strong>${arsip.total_transaksi_arsip}</strong><br/>
          Catatan: ${DB.esc(arsip.catatan || '-')}
        </p>

        <table style="width:100%;border-collapse:collapse;font-size:8.5pt;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1.5px solid #000;padding:4px;width:28px;">NO</th>
              <th style="border:1.5px solid #000;padding:4px;width:130px;">KODE NUSP</th>
              <th style="border:1.5px solid #000;padding:4px;text-align:left;">URAIAN / NAMA BARANG</th>
              <th style="border:1.5px solid #000;padding:4px;width:54px;">SATUAN</th>
              <th style="border:1.5px solid #000;padding:4px;width:58px;">STOK</th>
              <th style="border:1.5px solid #000;padding:4px;width:76px;">HARGA</th>
              <th style="border:1.5px solid #000;padding:4px;width:90px;">JUMLAH (Rp)</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            <tr style="font-weight:bold;font-style:italic;background:#f8fafc;">
              <td colspan="4" style="border:1.5px solid #000;padding:5px 6px;">JUMLAH SALDO AKHIR TAHUN ${arsip.tahun}</td>
              <td style="border:1.5px solid #000;padding:5px 5px;text-align:right;">${Number(arsip.total_unit || 0).toLocaleString('id-ID')}</td>
              <td style="border:1.5px solid #000;padding:5px 5px;"></td>
              <td style="border:1.5px solid #000;padding:5px 6px;text-align:right;">${Number(arsip.total_nilai || 0) === 0 ? '-' : Number(arsip.total_nilai).toLocaleString('id-ID')}</td>
            </tr>
          </tbody>
        </table>

        <p style="font-size:9pt;margin-top:8px;"><strong>Terbilang:</strong> <em>${DB.esc(terbilangAngka(arsip.total_nilai))} Rupiah</em></p>

        <table style="width:100%;text-align:center;font-size:9pt;margin-top:16px;page-break-inside:avoid;">
          <tr>
            <td style="width:50%;"></td>
            <td style="width:50%;">${DB.esc(cfg.kota)},  31 DESEMBER ${arsip.tahun}</td>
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
      </div>
    `;

    closeModal();
    setTimeout(() => window.print(), 180);
  }

  // ==================== INISIALISASI ====================

  function boot() {
    injectUI();
    renderStatusWidgets();

    if (window.DB && typeof DB.refreshAll === 'function' && !DB.refreshAll._tutupBukuPatched) {
      const origRefresh = DB.refreshAll.bind(DB);
      const wrapped = function () {
        const res = origRefresh();
        try {
          renderStatusWidgets();
          if (!document.getElementById('modal-tutup-buku')?.classList.contains('hidden')) {
            renderModal();
          }
        } catch {
          // Jangan ganggu refresh utama
        }
        return res;
      };
      wrapped._tutupBukuPatched = true;
      DB.refreshAll = wrapped;
    }
  }

  window.TutupBuku = {
    openModal,
    closeModal,
    setTab,
    selectArchive,
    setArchiveSubTab,
    onConfirmPhraseInput,
    downloadFullBackupNow,
    requestExecuteClose,
    downloadArchiveJson,
    requestRestoreArchive,
    downloadArchiveExcel,
    printArchive
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
