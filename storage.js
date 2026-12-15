(function () {
  const STORAGE_KEY = 'si_opname_persediaan_v1';

  const defaultData = () => ({
    profile: {
      instansi: 'Instansi Pemerintahan',
      operator: 'Pembantu Pengurus Barang',
      supervisor: 'Pengurus Barang / Atasan',
      activeRole: 'OPERATOR'
    },
    barang: [],
    transaksi: [],
    sesi_opname: [],
    detail_opname: []
  });

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      return {
        profile: { ...defaultData().profile, ...(parsed.profile || {}) },
        barang: Array.isArray(parsed.barang) ? parsed.barang : [],
        transaksi: Array.isArray(parsed.transaksi) ? parsed.transaksi : [],
        sesi_opname: Array.isArray(parsed.sesi_opname) ? parsed.sesi_opname : [],
        detail_opname: Array.isArray(parsed.detail_opname) ? parsed.detail_opname : []
      };
    } catch {
      return defaultData();
    }
  }

  let state = loadData();
  let currentPage = 'dashboard';

  function saveData(nextState) {
    if (nextState) state = nextState;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(angka) {
    const num = Number(angka || 0);
    const sign = num < 0 ? '-' : '';
    return `${sign}Rp ${Math.abs(num).toLocaleString('id-ID')}`;
  }

  function formatDate(iso) {
    if (!iso) return '-';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '-';
    return d.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function toast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
      success: 'bg-emerald-600 text-white',
      error: 'bg-red-600 text-white',
      warning: 'bg-amber-500 text-slate-900',
      info: 'bg-slate-800 text-white'
    };
    const el = document.createElement('div');
    el.className = `px-4 py-2.5 rounded-lg shadow-lg text-sm font-medium max-w-xs transition ${colors[type] || colors.info}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.classList.add('opacity-0');
      setTimeout(() => el.remove(), 250);
    }, 3000);
  }

  function getFrozenBarangMap() {
    const map = {};
    const activeFrozenSessions = state.sesi_opname.filter(
      (s) => s.is_frozen && (s.status === 'IN_PROGRESS' || s.status === 'REVIEW')
    );
    for (const sesi of activeFrozenSessions) {
      const details = state.detail_opname.filter((d) => d.sesi_opname_id === sesi.id);
      for (const d of details) {
        map[d.barang_id] = sesi;
      }
    }
    return map;
  }

  function renderProfileUI() {
    const { instansi, operator, supervisor, activeRole } = state.profile;
    const isSup = activeRole === 'SUPERVISOR';

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };

    setText('sidebar-instansi', instansi);
    setText('mobile-instansi', instansi);
    setVal('set-instansi', instansi);
    setVal('set-operator', operator);
    setVal('set-supervisor', supervisor);

    const roleText = isSup ? 'Supervisor' : 'Operator';
    const deskLabel = document.getElementById('role-label-desktop');
    const mobLabel = document.getElementById('role-label-mobile');
    const mobDot = document.getElementById('role-dot-mobile');

    if (deskLabel) {
      deskLabel.textContent = roleText;
      deskLabel.className = isSup ? 'font-medium text-amber-400' : 'font-medium text-emerald-400';
    }
    if (mobLabel) mobLabel.textContent = roleText;
    if (mobDot) {
      mobDot.className = isSup
        ? 'w-2 h-2 rounded-full bg-amber-400'
        : 'w-2 h-2 rounded-full bg-emerald-400';
    }
  }

  function renderDashboard() {
    const activeBarang = state.barang.filter((b) => b.is_active !== false);
    const totalNilai = activeBarang.reduce(
      (sum, b) => sum + Number(b.stok_saat_ini || 0) * Number(b.harga_satuan || 0),
      0
    );
    const sesiBerjalan = state.sesi_opname.filter(
      (s) => s.status === 'IN_PROGRESS' || s.status === 'REVIEW'
    );
    const frozenMap = getFrozenBarangMap();

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('dash-total-barang', activeBarang.length.toLocaleString('id-ID'));
    setText('dash-total-nilai', formatRupiah(totalNilai));
    setText('dash-sesi-aktif', sesiBerjalan.length.toLocaleString('id-ID'));
    setText('dash-barang-frozen', Object.keys(frozenMap).length.toLocaleString('id-ID'));

    // Daftar sesi opname aktif di dashboard
    const activeWrap = document.getElementById('dash-active-opname');
    if (activeWrap) {
      if (sesiBerjalan.length === 0) {
        activeWrap.innerHTML = `<p class="text-slate-400 text-sm">Tidak ada sesi opname yang sedang berjalan.</p>`;
      } else {
        activeWrap.innerHTML = sesiBerjalan
          .map((s) => {
            const badge =
              s.status === 'REVIEW'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-blue-100 text-blue-800';
            return `
              <div class="flex items-center justify-between py-2.5 border-b last:border-b-0 border-slate-100 gap-2">
                <div class="min-w-0">
                  <p class="font-medium text-slate-800 truncate">${esc(s.judul_sesi)}</p>
                  <p class="text-xs text-slate-500">${esc(s.kode_sesi)} ${s.is_frozen ? '• Freeze Aktif' : ''}</p>
                </div>
                <span class="px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${badge}">${esc(s.status)}</span>
              </div>
            `;
          })
          .join('');
      }
    }

    // 5 Mutasi terakhir di dashboard
    const mutasiWrap = document.getElementById('dash-recent-mutasi');
    if (mutasiWrap) {
      const recent = state.transaksi.slice(0, 5);
      if (recent.length === 0) {
        mutasiWrap.innerHTML = `<p class="text-slate-400 text-sm">Belum ada transaksi stok tercatat.</p>`;
      } else {
        mutasiWrap.innerHTML = recent
          .map((t) => {
            const brg = state.barang.find((b) => b.id === t.barang_id);
            const qtyLabel = t.jumlah > 0 ? `+${t.jumlah}` : `${t.jumlah}`;
            const qtyColor =
              t.jenis_transaksi === 'MASUK'
                ? 'text-emerald-600'
                : t.jenis_transaksi === 'KELUAR'
                ? 'text-red-600'
                : 'text-blue-600';
            return `
              <div class="flex items-center justify-between py-2.5 border-b last:border-b-0 border-slate-100 gap-2">
                <div class="min-w-0">
                  <p class="font-medium text-slate-800 truncate">${esc(brg ? brg.nama_barang : 'Barang dihapus')}</p>
                  <p class="text-xs text-slate-500">${esc(t.jenis_transaksi)} • ${formatDate(t.tanggal_transaksi)}</p>
                </div>
                <div class="text-right shrink-0">
                  <p class="font-bold text-sm ${qtyColor}">${qtyLabel}</p>
                  <p class="text-[11px] text-slate-400">Saldo: ${t.saldo_sesudah}</p>
                </div>
              </div>
            `;
          })
          .join('');
      }
    }
  }

  function switchPage(page) {
    currentPage = page;
    document.querySelectorAll('.page-section').forEach((sec) => {
      sec.classList.toggle('hidden', sec.id !== `page-${page}`);
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('nav-active', btn.dataset.nav === page);
    });
    document.querySelectorAll('.nav-mobile-btn').forEach((btn) => {
      btn.classList.toggle('nav-mobile-active', btn.dataset.nav === page);
    });

    if (page === 'dashboard') renderDashboard();
    if (page === 'barang' && window.MasterApp) window.MasterApp.renderBarang();
    if (page === 'mutasi' && window.MasterApp) window.MasterApp.renderMutasi();
    if (page === 'opname' && window.OpnameApp) window.OpnameApp.renderAll();
    if (page === 'pengaturan') renderProfileUI();
    if (window.lucide) lucide.createIcons();
  }

  function toggleRole() {
    state.profile.activeRole =
      state.profile.activeRole === 'OPERATOR' ? 'SUPERVISOR' : 'OPERATOR';
    saveData();
    renderProfileUI();
    toast(
      state.profile.activeRole === 'SUPERVISOR'
        ? 'Mode aktif: SUPERVISOR (dapat menyetujui opname)'
        : 'Mode aktif: OPERATOR (pencatatan & hitung fisik)',
      'info'
    );
    if (window.OpnameApp) window.OpnameApp.renderAll();
  }

  function saveProfile(event) {
    event.preventDefault();
    state.profile.instansi =
      document.getElementById('set-instansi').value.trim() || 'Instansi Pemerintahan';
    state.profile.operator =
      document.getElementById('set-operator').value.trim() || 'Pembantu Pengurus Barang';
    state.profile.supervisor =
      document.getElementById('set-supervisor').value.trim() || 'Pengurus Barang / Atasan';
    saveData();
    renderProfileUI();
    toast('Identitas instansi & pejabat berhasil disimpan.');
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const tgl = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `backup-stock-opname-${tgl}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('File backup (.json) berhasil diunduh.');
  }

  function importJSON(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!Array.isArray(parsed.barang) || !Array.isArray(parsed.sesi_opname)) {
          throw new Error('Format tidak sesuai');
        }
        state = {
          profile: { ...defaultData().profile, ...(parsed.profile || {}) },
          barang: parsed.barang,
          transaksi: Array.isArray(parsed.transaksi) ? parsed.transaksi : [],
          sesi_opname: parsed.sesi_opname,
          detail_opname: Array.isArray(parsed.detail_opname) ? parsed.detail_opname : []
        };
        saveData();
        refreshAll();
        toast('Data berhasil dipulihkan dari file backup.');
      } catch {
        toast('File backup tidak valid atau rusak.', 'error');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  }

  function exportBarangCSV() {
    const rows = state.barang.filter((b) => b.is_active !== false);
    if (rows.length === 0) {
      toast('Belum ada data barang untuk diekspor.', 'warning');
      return;
    }
    const headers = [
      'Kode SKU',
      'Barcode',
      'Nama Barang',
      'Kategori',
      'Satuan',
      'Lokasi Rak',
      'Harga Satuan',
      'Stok Sistem',
      'Total Nilai'
    ];
    const csvEscape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [headers.join(',')];
    for (const b of rows) {
      const total = Number(b.stok_saat_ini || 0) * Number(b.harga_satuan || 0);
      lines.push(
        [
          b.kode_sku,
          b.barcode || '',
          b.nama_barang,
          b.kategori,
          b.satuan,
          b.lokasi_rak || '',
          b.harga_satuan,
          b.stok_saat_ini,
          total
        ]
          .map(csvEscape)
          .join(',')
      );
    }
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `master-persediaan-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast('File CSV/Excel Master Barang berhasil diunduh.');
  }

  function seedDemo() {
    if (
      state.barang.length > 0 &&
      !confirm('Sudah ada data barang. Tambahkan contoh barang kantor ke daftar yang ada?')
    ) {
      return;
    }
    const now = new Date().toISOString();
    const samples = [
      { kode_sku: 'ATK-001', barcode: '8991234000011', nama_barang: 'Kertas HVS A4 70gr Sinar Dunia', kategori: 'ATK', satuan: 'Rim', lokasi_rak: 'Rak A-01', harga_satuan: 52000, stok_saat_ini: 25 },
      { kode_sku: 'ATK-002', barcode: '8991234000028', nama_barang: 'Kertas HVS F4 70gr Sinar Dunia', kategori: 'ATK', satuan: 'Rim', lokasi_rak: 'Rak A-02', harga_satuan: 58000, stok_saat_ini: 18 },
      { kode_sku: 'ATK-003', barcode: '8991234000035', nama_barang: 'Tinta Printer Epson 003 Hitam', kategori: 'Bahan Cetak', satuan: 'Botol', lokasi_rak: 'Rak B-01', harga_satuan: 95000, stok_saat_ini: 8 },
      { kode_sku: 'ATK-004', barcode: '8991234000042', nama_barang: 'Ballpoint Standard AE7 Hitam', kategori: 'ATK', satuan: 'Box', lokasi_rak: 'Rak A-03', harga_satuan: 24000, stok_saat_ini: 12 },
      { kode_sku: 'KBR-001', barcode: '8991234000059', nama_barang: 'Sabun Cuci Tangan Cair 500ml', kategori: 'Alat Kebersihan', satuan: 'Botol', lokasi_rak: 'Rak C-01', harga_satuan: 22000, stok_saat_ini: 10 },
      { kode_sku: 'LST-001', barcode: '8991234000066', nama_barang: 'Lampu LED Philips 12 Watt Putih', kategori: 'Alat Listrik', satuan: 'Pcs', lokasi_rak: 'Rak D-01', harga_satuan: 45000, stok_saat_ini: 6 }
    ];

    let added = 0;
    for (const item of samples) {
      const exists = state.barang.some(
        (b) => b.kode_sku.toLowerCase() === item.kode_sku.toLowerCase()
      );
      if (exists) continue;
      const id = uid('brg');
      state.barang.push({
        id,
        ...item,
        is_active: true,
        created_at: now,
        updated_at: now
      });
      state.transaksi.unshift({
        id: uid('trx'),
        barang_id: id,
        sesi_opname_id: null,
        jenis_transaksi: 'MASUK',
        jumlah: item.stok_saat_ini,
        saldo_sebelum: 0,
        saldo_sesudah: item.stok_saat_ini,
        no_dokumen: 'SALDO-AWAL',
        keterangan: 'Pengisian saldo awal contoh',
        actor_name: state.profile.operator,
        tanggal_transaksi: now
      });
      added++;
    }

    saveData();
    refreshAll();
    toast(added > 0 ? `${added} contoh barang kantor berhasil ditambahkan.` : 'Contoh barang sudah ada di daftar.');
  }

  function resetAll() {
    if (!confirm('Hapus SELURUH data barang, mutasi, dan riwayat opname di perangkat ini?')) return;
    state = defaultData();
    saveData();
    refreshAll();
    toast('Seluruh data berhasil dikosongkan.', 'warning');
  }

  function refreshAll() {
    renderProfileUI();
    renderDashboard();
    if (window.MasterApp) window.MasterApp.renderAll();
    if (window.OpnameApp) window.OpnameApp.renderAll();
    if (window.lucide) lucide.createIcons();
  }

  window.DB = {
    getData: () => state,
    saveData,
    uid,
    esc,
    formatRupiah,
    formatDate,
    toast,
    getFrozenBarangMap,
    switchPage,
    toggleRole,
    saveProfile,
    exportJSON,
    importJSON,
    exportBarangCSV,
    seedDemo,
    resetAll,
    renderDashboard,
    refreshAll,
    getCurrentPage: () => currentPage
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderProfileUI();
    switchPage('dashboard');
  });
})();
