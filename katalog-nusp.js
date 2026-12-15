(function () {
  const EXCEL_URL = encodeURI('./NUSP FINAL 2023 SALATIGA.xlsx');
  const MAX_RENDER = 60;

  let catalogItems = [];
  let catalogCategories = [];
  let isLoaded = false;
  let isLoading = false;
  let loadError = '';
  let scopeMode = 'KANTOR'; // 'KANTOR' | 'SEMUA'
  let searchQuery = '';
  let selectedKategori = '';
  let searchTimer = null;

  function injectUI() {
    // 1. Tambah tombol Katalog NUSP di halaman Master Barang
    const addBtn = document.querySelector('#page-barang button[onclick*="openBarangModal"]');
    if (addBtn && !document.getElementById('btn-open-nusp-toolbar')) {
      if (addBtn.parentElement) addBtn.parentElement.classList.add('flex-wrap');
      const btn = document.createElement('button');
      btn.id = 'btn-open-nusp-toolbar';
      btn.type = 'button';
      btn.onclick = () => window.NuspCatalog.openModal();
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="book-open" class="w-4 h-4"></i> Katalog NUSP';
      addBtn.parentElement?.insertBefore(btn, addBtn);
    }

    // 2. Tambah tombol pintas di dalam Modal Tambah/Edit Barang
    const hiddenId = document.getElementById('brg-id');
    if (hiddenId && !document.getElementById('btn-open-nusp-form')) {
      const wrap = document.createElement('div');
      wrap.className = 'p-2.5 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-between gap-2';
      wrap.innerHTML = `
        <div class="min-w-0">
          <p class="text-xs font-semibold text-blue-900">Isi Otomatis dari Standar NUSP</p>
          <p class="text-[11px] text-blue-700">Kode NUSP, Nama Barang, Kategori & Satuan terisi otomatis.</p>
        </div>
        <button id="btn-open-nusp-form" type="button" onclick="NuspCatalog.openModal()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shrink-0">
          Cari NUSP
        </button>
      `;
      hiddenId.insertAdjacentElement('afterend', wrap);
    }

    // 3. Sisipkan Modal Pencarian Katalog NUSP
    if (!document.getElementById('modal-nusp')) {
      const modal = document.createElement('div');
      modal.id = 'modal-nusp';
      modal.className =
        'no-print hidden fixed inset-0 z-[55] bg-slate-900/70 flex items-center justify-center p-3 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between gap-2">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Katalog Standar NUSP Persediaan</h3>
              <p id="nusp-subtitle" class="text-xs text-slate-500">Pilih barang untuk mengisi form Master Barang secara otomatis.</p>
            </div>
            <button type="button" onclick="NuspCatalog.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="p-3 bg-slate-50 border-b border-slate-200 space-y-2.5">
            <div class="flex flex-wrap gap-2">
              <button id="nusp-tab-kantor" type="button" onclick="NuspCatalog.setScope('KANTOR')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Kegiatan Kantor (ATK, Kertas, Komputer, dll.)
              </button>
              <button id="nusp-tab-semua" type="button" onclick="NuspCatalog.setScope('SEMUA')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Semua NUSP
              </button>
            </div>
            <div class="flex flex-col sm:flex-row gap-2">
              <input id="nusp-search-input" type="text" oninput="NuspCatalog.onSearchInput(this.value)" placeholder="Ketik nama barang atau kode NUSP (mis. HVS A4, Tinta, Sapu)..." class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
              <select id="nusp-kategori-select" onchange="NuspCatalog.onKategoriChange(this.value)" class="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white sm:max-w-[220px]">
                <option value="">Semua Kategori</option>
              </select>
            </div>
          </div>

          <div id="nusp-result-list" class="flex-1 overflow-y-auto p-3 space-y-2 min-h-[260px]"></div>

          <div class="px-4 py-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
            <span id="nusp-result-count">Memuat katalog...</span>
            <button type="button" onclick="NuspCatalog.closeModal()" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-medium">
              Tutup
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  async function ensureLoaded() {
    if (isLoaded || isLoading) return;
    isLoading = true;
    loadError = '';
    renderList();

    try {
      if (typeof XLSX === 'undefined') {
        throw new Error('Library pembaca Excel (SheetJS) belum termuat. Coba refresh halaman.');
      }
      const res = await fetch(EXCEL_URL);
      if (!res.ok) {
        throw new Error('File Excel NUSP belum ditemukan di GitHub Pages (tunggu 1 menit lalu coba lagi).');
      }
      const buf = await res.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const sheetName = wb.SheetNames[0];
      const sheet = wb.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

      const l5Map = {};
      const l6Map = {};
      for (let i = 1; i < rows.length; i++) {
        const code = String(rows[i][8] ?? '').trim();
        const nama = String(rows[i][9] ?? '').trim();
        if (!code || !nama) continue;
        const parts = code.split('.');
        if (parts.length === 5) l5Map[code] = nama;
        else if (parts.length === 6) l6Map[code] = nama;
      }

      const items = [];
      const katSet = new Set();

      for (let i = 1; i < rows.length; i++) {
        const r = rows[i];
        const sub3 = r[7];
        const code = String(r[8] ?? '').trim();
        const nama = String(r[9] ?? '').trim();
        const satuanRaw = String(r[10] ?? '').trim();

        const isLeaf =
          (sub3 !== '' && sub3 !== null && sub3 !== undefined) || satuanRaw !== '';
        if (!isLeaf || !code || !nama) continue;

        const parts = code.split('.');
        const l6Code = parts.length >= 6 ? parts.slice(0, 6).join('.') : '';
        const l5Code = parts.length >= 5 ? parts.slice(0, 5).join('.') : '';
        const kategori = l6Map[l6Code] || l5Map[l5Code] || 'LAINNYA';
        const satuan = satuanRaw || 'Buah';

        katSet.add(kategori);
        items.push({
          nusp: code,
          nama,
          satuan,
          kategori,
          isKantor: code.startsWith('1.1.7.01.03.'),
          searchKey: `${code} ${nama} ${kategori} ${satuan}`.toLowerCase()
        });
      }

      catalogItems = items;
      catalogCategories = Array.from(katSet).sort((a, b) => a.localeCompare(b, 'id'));
      isLoaded = true;
      populateKategoriOptions();
    } catch (err) {
      loadError = err?.message || 'Gagal membaca file Excel NUSP.';
    } finally {
      isLoading = false;
      renderList();
    }
  }

  function populateKategoriOptions() {
    const select = document.getElementById('nusp-kategori-select');
    if (!select) return;

    const scopedItems =
      scopeMode === 'KANTOR' ? catalogItems.filter((it) => it.isKantor) : catalogItems;
    const cats = Array.from(new Set(scopedItems.map((it) => it.kategori))).sort((a, b) =>
      a.localeCompare(b, 'id')
    );

    select.innerHTML =
      '<option value="">Semua Kategori</option>' +
      cats.map((k) => `<option value="${DB.esc(k)}">${DB.esc(k)}</option>`).join('');

    if (cats.includes(selectedKategori)) {
      select.value = selectedKategori;
    } else {
      selectedKategori = '';
      select.value = '';
    }
  }

  function updateTabStyles() {
    const tabKantor = document.getElementById('nusp-tab-kantor');
    const tabSemua = document.getElementById('nusp-tab-semua');
    if (!tabKantor || !tabSemua) return;

    const activeCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white transition';
    const idleCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';

    tabKantor.className = scopeMode === 'KANTOR' ? activeCls : idleCls;
    tabSemua.className = scopeMode === 'SEMUA' ? activeCls : idleCls;

    if (isLoaded) {
      const kantorCount = catalogItems.filter((it) => it.isKantor).length;
      tabKantor.textContent = `Kegiatan Kantor (${kantorCount.toLocaleString('id-ID')})`;
      tabSemua.textContent = `Semua NUSP (${catalogItems.length.toLocaleString('id-ID')})`;
    }
  }

  function renderList() {
    updateTabStyles();
    const listEl = document.getElementById('nusp-result-list');
    const countEl = document.getElementById('nusp-result-count');
    if (!listEl || !countEl) return;

    if (isLoading) {
      listEl.innerHTML = `
        <div class="py-12 text-center space-y-2">
          <div class="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p class="text-sm font-medium text-slate-700">Membaca katalog NUSP FINAL 2023 SALATIGA...</p>
          <p class="text-xs text-slate-400">Hanya butuh beberapa detik saat pertama kali dibuka.</p>
        </div>
      `;
      countEl.textContent = 'Memuat data Excel...';
      return;
    }

    if (loadError) {
      listEl.innerHTML = `
        <div class="p-6 text-center space-y-3">
          <p class="text-sm font-semibold text-red-600">${DB.esc(loadError)}</p>
          <button type="button" onclick="NuspCatalog.retryLoad()" class="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg">
            Coba Muat Ulang
          </button>
        </div>
      `;
      countEl.textContent = 'Gagal memuat katalog.';
      return;
    }

    const q = searchQuery.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const existingSkus = new Set(
      DB.getData()
        .barang.filter((b) => b.is_active !== false)
        .map((b) => String(b.kode_sku || '').trim().toLowerCase())
    );

    const matches = [];
    for (let i = 0; i < catalogItems.length; i++) {
      const it = catalogItems[i];
      if (scopeMode === 'KANTOR' && !it.isKantor) continue;
      if (selectedKategori && it.kategori !== selectedKategori) continue;
      if (tokens.length > 0) {
        let ok = true;
        for (let t = 0; t < tokens.length; t++) {
          if (!it.searchKey.includes(tokens[t])) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;
      }
      matches.push(it);
    }

    const visible = matches.slice(0, MAX_RENDER);
    countEl.textContent =
      matches.length > MAX_RENDER
        ? `Menampilkan ${MAX_RENDER} dari ${matches.length.toLocaleString('id-ID')} barang — ketik kata kunci lebih spesifik.`
        : `Ditemukan ${matches.length.toLocaleString('id-ID')} barang.`;

    if (visible.length === 0) {
      listEl.innerHTML = `
        <div class="py-10 text-center text-sm text-slate-500">
          Tidak ada barang NUSP yang cocok.<br/>
          <span class="text-xs text-slate-400">Coba ganti kata kunci atau klik tab "Semua NUSP".</span>
        </div>
      `;
      return;
    }

    listEl.innerHTML = visible
      .map((it) => {
        const sudahAda = existingSkus.has(it.nusp.toLowerCase());
        return `
          <div class="p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">${DB.esc(it.nusp)}</span>
                <span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">${DB.esc(it.kategori)}</span>
                ${sudahAda ? '<span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">Sudah di Gudang</span>' : ''}
              </div>
              <p class="font-semibold text-sm text-slate-900 mt-1">${DB.esc(it.nama)}</p>
              <p class="text-xs text-slate-500">Satuan standar: <strong>${DB.esc(it.satuan)}</strong></p>
            </div>
            <button type="button" onclick="NuspCatalog.selectItem('${DB.esc(it.nusp)}')" class="px-3.5 py-2 ${sudahAda ? 'bg-slate-200 hover:bg-slate-300 text-slate-700' : 'bg-blue-600 hover:bg-blue-700 text-white'} text-xs font-semibold rounded-lg shrink-0">
              Pilih
            </button>
          </div>
        `;
      })
      .join('');
  }

  function openModal() {
    injectUI();
    document.getElementById('modal-nusp')?.classList.remove('hidden');
    if (!isLoaded && !isLoading) {
      ensureLoaded();
    } else {
      populateKategoriOptions();
      renderList();
    }
    setTimeout(() => document.getElementById('nusp-search-input')?.focus(), 80);
  }

  function closeModal() {
    document.getElementById('modal-nusp')?.classList.add('hidden');
  }

  function setScope(mode) {
    scopeMode = mode;
    populateKategoriOptions();
    renderList();
  }

  function onSearchInput(val) {
    searchQuery = val;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderList, 150);
  }

  function onKategoriChange(val) {
    selectedKategori = val;
    renderList();
  }

  function retryLoad() {
    isLoaded = false;
    ensureLoaded();
  }

  function selectItem(nuspCode) {
    const item = catalogItems.find((it) => it.nusp === nuspCode);
    if (!item) return;

    const barangModal = document.getElementById('modal-barang');
    if (barangModal && barangModal.classList.contains('hidden')) {
      window.MasterApp?.openBarangModal();
    }

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    };

    setVal('brg-sku', item.nusp);
    setVal('brg-nama', item.nama);
    setVal('brg-kategori', item.kategori);
    setVal('brg-satuan', item.satuan);

    closeModal();
    DB.toast(`NUSP terisi: ${item.nama}. Lengkapi Rak, Harga & Stok Awal.`, 'info');
    setTimeout(() => document.getElementById('brg-rak')?.focus(), 80);
  }

  window.NuspCatalog = {
    openModal,
    closeModal,
    setScope,
    onSearchInput,
    onKategoriChange,
    retryLoad,
    selectItem
  };

  document.addEventListener('DOMContentLoaded', injectUI);
})();
