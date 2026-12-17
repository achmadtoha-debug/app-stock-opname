(function () {
  const SHEET_META = [
    { sheet: '28.c.1.BBK', jenis: 'BAHAN-BAHAN BANGUNAN DAN KONSTRUKSI', prefix: '1.1.7.01.01.01' },
    { sheet: '28.c.2.BKL', jenis: 'BAHAN KIMIA LAINNYA', prefix: '1.1.7.01.01.02' },
    { sheet: '28.c.3. BBM', jenis: 'BAHAN BAKAR DAN PELUMAS', prefix: '1.1.7.01.01.04' },
    { sheet: '28.c.4.TG', jenis: 'PENGISIAN TABUNG GAS DAPUR DAN AIR MINUM ISI ULANG', prefix: '1.1.7.01.01.10' },
    { sheet: '28.c.5.BL', jenis: 'BAHAN LAINNYA', prefix: '1.1.7.01.01.12' },
    { sheet: '28.c.6.SCAA', jenis: 'SUKU CADANG ALAT ANGKUTAN', prefix: '1.1.7.01.02.01' },
    { sheet: '28.c.7.SCL', jenis: 'SUKU CADANG LAINNYA', prefix: '1.1.7.01.02.11' },
    { sheet: '28.c.8.ATK', jenis: 'ALAT TULIS KANTOR', prefix: '1.1.7.01.03.01' },
    { sheet: '28.c.9.KC', jenis: 'KERTAS DAN COVER', prefix: '1.1.7.01.03.02' },
    { sheet: '28.c.10.Cetakan', jenis: 'BARANG CETAKAN', prefix: '1.1.7.01.03.03' },
    { sheet: '28.c.11.Benda Pos', jenis: 'BENDA POS', prefix: '1.1.7.01.03.04' },
    { sheet: '28.c.12.Bahan Komputer', jenis: 'BAHAN KOMPUTER', prefix: '1.1.7.01.03.06' },
    { sheet: '28.c.13.Perabot', jenis: 'PERABOT KANTOR', prefix: '1.1.7.01.03.07' },
    { sheet: '28.c.14.Listrik', jenis: 'ALAT LISTRIK DAN ELEKTRONIK', prefix: '1.1.7.01.03.08' },
    { sheet: '28.c.15.SCM', jenis: 'SUVENIR / CENDERA MATA', prefix: '1.1.7.01.03.12' },
    { sheet: '28.c.17.BUKKL', jenis: 'ALAT / BAHAN UNTUK KEGIATAN KANTOR LAINNYA', prefix: '1.1.7.01.03.13' },
    { sheet: '28.c.18.NTR', jenis: 'NATURA', prefix: '1.1.7.01.07.01' },
    { sheet: '28.c.19.NP', jenis: 'NATURA DAN PAKAN LAINNYA', prefix: '1.1.7.01.07.03' }
  ];

  let parsedRows = [];
  let loadedFileName = '';
  let duplicateCodeCount = 0;
  let duplicateNameCount = 0;
  let filterSheet = '';
  let filterSearch = '';
  let codeMode = 'AUTO'; // 'AUTO' | 'ALWAYS_UNIQUE'

  function normalizeKey(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/\s+/g, '')
      .trim();
  }

  function findSheetMeta(sheetName, jenisHeaderRaw) {
    const sKey = normalizeKey(sheetName);
    let meta = SHEET_META.find((m) => normalizeKey(m.sheet) === sKey);
    if (meta) return meta;

    const jClean = String(jenisHeaderRaw || '')
      .replace(/^(jenis|janis)\s*:\s*/i, '')
      .trim()
      .toLowerCase();

    if (jClean) {
      meta = SHEET_META.find((m) => m.jenis.toLowerCase() === jClean);
      if (meta) return meta;
    }

    return null;
  }

  function normalizeUnit(raw) {
    const s = String(raw || '').trim();
    if (!s) return 'Buah';
    const low = s.toLowerCase();
    if (low === 'dos') return 'Dus';
    return low.charAt(0).toUpperCase() + low.slice(1);
  }

  function parseNumber(val) {
    if (typeof val === 'number') {
      return Number.isFinite(val) ? val : 0;
    }
    const raw = String(val ?? '').trim();
    if (!raw || raw.startsWith('#')) return 0;

    // Bersihkan "Rp" dan spasi
    let clean = raw.replace(/rp\.?/gi, '').replace(/\s+/g, '');
    if (!clean) return 0;

    // Tangani pemisah ribuan/desimal Indonesia vs titik desimal
    if (clean.includes(',') && clean.includes('.')) {
      clean = clean.replace(/\./g, '').replace(',', '.');
    } else if (/^\d{1,3}(\.\d{3})+$/.test(clean)) {
      clean = clean.replace(/\./g, '');
    } else if (clean.includes(',')) {
      clean = clean.replace(',', '.');
    }

    const num = Number(clean);
    return Number.isFinite(num) ? num : 0;
  }

  function makeItemSignature(nama, kategori, satuan, harga) {
    return [
      String(nama || '').trim().toLowerCase(),
      String(kategori || '').trim().toLowerCase(),
      String(satuan || '').trim().toLowerCase(),
      Number(harga || 0)
    ].join('|');
  }

  function parseWorkbook(arrayBuffer) {
    const wb = XLSX.read(arrayBuffer, { type: 'array' });
    const rows = [];
    const rawCodeCounts = new Map();
    const sheetNameCounts = new Map();

    for (const sName of wb.SheetNames) {
      const sKey = normalizeKey(sName);
      if (sKey === '28.c' || sKey.startsWith('chart')) continue;

      const ws = wb.Sheets[sName];
      if (!ws || !ws['!ref']) continue;

      const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: true });
      const jenisRaw = String(aoa[6]?.[0] ?? '').trim();
      const meta = findSheetMeta(sName, jenisRaw);
      if (!meta) continue;

      for (let r = 11; r < aoa.length; r++) {
        const line = aoa[r] || [];
        const uraianRaw = String(line[2] ?? '').trim();
        if (uraianRaw.toUpperCase().startsWith('JUMLAH')) break;
        if (!uraianRaw || uraianRaw === '0' || uraianRaw === 'Nama Barang' || uraianRaw === 'None') {
          continue;
        }

        const rawKode = String(line[1] ?? '').trim();
        const satuan = normalizeUnit(line[3]);
        const stok = Math.max(0, parseNumber(line[4]));
        const harga = Math.max(0, parseNumber(line[5]));

        if (rawKode) {
          const k = rawKode.toLowerCase();
          rawCodeCounts.set(k, (rawCodeCounts.get(k) || 0) + 1);
        }

        const nameKey = `${meta.sheet}|${uraianRaw.toLowerCase()}`;
        sheetNameCounts.set(nameKey, (sheetNameCounts.get(nameKey) || 0) + 1);

        rows.push({
          sheet: meta.sheet,
          jenis: meta.jenis,
          prefix: meta.prefix,
          excelRow: r + 1,
          rawKode,
          assignedKode: '',
          kodeSource: 'AUTO_UNIK', // 'ASLI' | 'AUTO_UNIK'
          nama: uraianRaw,
          satuan,
          stok,
          harga,
          isDupCode: false,
          isDupName: false,
          existsInMaster: false,
          selected: false
        });
      }
    }

    let dupCodeRows = 0;
    let dupNameRows = 0;
    for (const row of rows) {
      if (row.rawKode && (rawCodeCounts.get(row.rawKode.toLowerCase()) || 0) > 1) {
        row.isDupCode = true;
        dupCodeRows++;
      }
      const nameKey = `${row.sheet}|${row.nama.toLowerCase()}`;
      if ((sheetNameCounts.get(nameKey) || 0) > 1) {
        row.isDupName = true;
        dupNameRows++;
      }
    }

    duplicateCodeCount = dupCodeRows;
    duplicateNameCount = dupNameRows;
    parsedRows = rows;
    recomputeMatchesAndCodes(true);
  }

  function recomputeMatchesAndCodes(resetSelection) {
    const existingBarang = DB.getData().barang.filter((b) => b.is_active !== false);
    const allExistingCodes = new Set();
    const existingSigs = new Set();
    const existingCodeToName = new Map();

    for (const b of DB.getData().barang) {
      if (b.kode_sku) {
        const k = String(b.kode_sku).trim().toLowerCase();
        allExistingCodes.add(k);
        existingCodeToName.set(k, String(b.nama_barang || '').trim().toLowerCase());
      }
      if (b.barcode) {
        allExistingCodes.add(String(b.barcode).trim().toLowerCase());
      }
    }

    for (const b of existingBarang) {
      existingSigs.add(makeItemSignature(b.nama_barang, b.kategori, b.satuan, b.harga_satuan));
    }

    const usedCodes = new Set(allExistingCodes);
    const seqByPrefix = new Map();

    function nextUniqueCode(prefix) {
      let seq = (seqByPrefix.get(prefix) || 0) + 1;
      while (true) {
        const candidate = `${prefix}.999.${String(seq).padStart(3, '0')}`;
        if (!usedCodes.has(candidate.toLowerCase())) {
          seqByPrefix.set(prefix, seq);
          usedCodes.add(candidate.toLowerCase());
          return candidate;
        }
        seq++;
      }
    }

    for (const row of parsedRows) {
      const sig = makeItemSignature(row.nama, row.jenis, row.satuan, row.harga);
      const rawLow = row.rawKode.toLowerCase();
      const matchedExistingByCode =
        rawLow &&
        !row.isDupCode &&
        existingCodeToName.has(rawLow) &&
        existingCodeToName.get(rawLow) === row.nama.toLowerCase();

      row.existsInMaster = existingSigs.has(sig) || matchedExistingByCode;

      if (
        codeMode === 'AUTO' &&
        row.rawKode &&
        !row.isDupCode &&
        (matchedExistingByCode || !usedCodes.has(rawLow))
      ) {
        row.assignedKode = row.rawKode;
        row.kodeSource = 'ASLI';
        usedCodes.add(rawLow);
      } else {
        row.assignedKode = nextUniqueCode(row.prefix);
        row.kodeSource = 'AUTO_UNIK';
      }

      if (resetSelection) {
        row.selected = !row.existsInMaster && row.stok > 0;
      }
    }
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Tombol Impor Excel di toolbar Master Barang
    const addBrgBtn = document.querySelector('#page-barang button[onclick*="openBarangModal"]');
    if (addBrgBtn && !document.getElementById('btn-open-impor-excel')) {
      if (addBrgBtn.parentElement) addBrgBtn.parentElement.classList.add('flex-wrap');
      const btn = document.createElement('button');
      btn.id = 'btn-open-impor-excel';
      btn.type = 'button';
      btn.onclick = () => window.ImporExcel.openModal();
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-lg';
      btn.innerHTML = '<i data-lucide="file-up" class="w-4 h-4"></i> Impor Excel';
      addBrgBtn.parentElement?.insertBefore(btn, addBrgBtn);
    }

    // 2. Tombol sekunder di halaman Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('card-impor-excel-shortcut')) {
      const card = document.createElement('div');
      card.id = 'card-impor-excel-shortcut';
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3';
      card.innerHTML = `
        <div>
          <h3 class="font-semibold text-slate-900">Impor Daftar Barang dari Excel BA Stock Opname</h3>
          <p class="text-xs text-slate-500 mt-0.5">Tarik otomatis daftar barang dari file <strong>BA STOCK OPNAME 2026.xlsx</strong> ke Master Barang lengkap dengan pengelompokan 18 Lampiran 13.</p>
        </div>
        <button type="button" onclick="ImporExcel.openModal()" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg shrink-0">
          <i data-lucide="file-up" class="w-4 h-4"></i> Buka Impor Excel
        </button>
      `;
      const cloudCard = document.getElementById('cloud-settings-card');
      if (cloudCard) cloudCard.insertAdjacentElement('afterend', card);
      else pagePengaturan.appendChild(card);
    }

    // 3. Modal Impor Excel
    if (!document.getElementById('modal-impor-excel')) {
      const modal = document.createElement('div');
      modal.id = 'modal-impor-excel';
      modal.className =
        'no-print hidden fixed inset-0 z-[60] bg-slate-900/75 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Impor Barang dari Excel BA Stock Opname</h3>
              <p class="text-xs text-slate-500">Pilih file <strong>BA STOCK OPNAME 2026.xlsx</strong> (atau format Lampiran 13 serupa) untuk meninjau barang sebelum dimasukkan ke Master Barang.</p>
            </div>
            <button type="button" onclick="ImporExcel.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="p-3 bg-slate-50 border-b border-slate-200 space-y-2.5 shrink-0">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">1. Pilih File Excel (.xlsx / .xls)</label>
                <input id="imp-file-input" type="file" accept=".xlsx,.xls" onchange="ImporExcel.handleFile(this)" class="w-full text-xs text-slate-700 file:mr-2.5 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-600 file:text-white hover:file:bg-amber-700 bg-white border border-slate-300 rounded-lg" />
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">2. Aturan Kode NUSP</label>
                <select id="imp-code-mode" onchange="ImporExcel.onOptionChange()" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white">
                  <option value="AUTO">Otomatis (Pakai kode asli jika unik; rapikan jika kosong/duplikat)</option>
                  <option value="ALWAYS_UNIQUE">Selalu buat kode unik per kelompok (1.1.7.01.xx.yy.999.xxx)</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">3. Lokasi Rak Default</label>
                <input id="imp-default-rak" type="text" value="Gudang Utama" placeholder="Mis. Gudang Utama / Lemari ATK" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white" />
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="inline-flex items-center gap-2 cursor-pointer text-slate-700">
                <input id="imp-record-tx" type="checkbox" onchange="ImporExcel.onOptionChange()" class="rounded text-amber-600" />
                <span>Catat stok awal (&gt; 0) sebagai transaksi <strong>MASUK</strong> di riwayat mutasi</span>
              </label>
              <div id="imp-tx-date-wrap" class="hidden flex items-center gap-1.5">
                <span class="text-[11px] text-slate-500">Tgl Saldo Awal:</span>
                <input id="imp-tx-date" type="date" value="2025-12-31" class="px-2 py-1 border border-slate-300 rounded-md text-xs bg-white" />
              </div>
            </div>

            <div id="imp-toolbar-filters" class="hidden space-y-2 pt-1.5 border-t border-slate-200">
              <div id="imp-stats-banner" class="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-900"></div>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="ImporExcel.selectPreset('POSITIVE')" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-700">
                    Pilih Saldo &gt; 0
                  </button>
                  <button type="button" onclick="ImporExcel.selectPreset('ALL')" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-700">
                    Pilih Semua Baru
                  </button>
                  <button type="button" onclick="ImporExcel.selectPreset('NONE')" class="px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-xs font-medium text-red-600">
                    Batal Pilih
                  </button>
                </div>
                <div class="flex flex-col sm:flex-row gap-1.5">
                  <select id="imp-filter-sheet" onchange="ImporExcel.onFilterChange()" class="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white">
                    <option value="">Semua Sheet Lampiran</option>
                  </select>
                  <input id="imp-filter-search" type="text" oninput="ImporExcel.onFilterChange()" placeholder="Cari nama / kode..." class="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white sm:w-48" />
                </div>
              </div>
            </div>
          </div>

          <div id="imp-preview-body" class="flex-1 overflow-auto p-3 min-h-[240px]">
            <div class="py-12 text-center text-sm text-slate-400">
              Pilih file Excel <strong>BA STOCK OPNAME 2026.xlsx</strong> di atas untuk melihat pratinjau daftar barang.
            </div>
          </div>

          <div class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <p id="imp-footer-summary" class="text-xs text-slate-600">Belum ada file dipilih.</p>
            <div class="flex justify-end gap-2">
              <button type="button" onclick="ImporExcel.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
                Batal
              </button>
              <button id="btn-imp-execute" type="button" disabled onclick="ImporExcel.executeImport()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white text-xs font-semibold">
                <i data-lucide="download" class="w-4 h-4"></i> Impor Barang Terpilih
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function openModal() {
    injectUI();
    document.getElementById('modal-impor-excel')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeModal() {
    document.getElementById('modal-impor-excel')?.classList.add('hidden');
  }

  function handleFile(input) {
    const file = input?.files?.[0];
    if (!file) return;

    if (typeof XLSX === 'undefined') {
      DB.toast('Library pembaca Excel (SheetJS) belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    loadedFileName = file.name;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        parseWorkbook(ev.target.result);
        if (parsedRows.length === 0) {
          DB.toast('Tidak ditemukan baris barang pada format Lampiran 13 di file tersebut.', 'warning');
          document.getElementById('imp-toolbar-filters')?.classList.add('hidden');
          document.getElementById('imp-preview-body').innerHTML =
            '<div class="py-10 text-center text-sm text-amber-700">File tidak memiliki sheet Lampiran 13 (`28.c.1.BBK` s.d. `28.c.19.NP`) yang berisi daftar barang.</div>';
          updateFooterSummary();
          return;
        }
        populateSheetFilter();
        document.getElementById('imp-toolbar-filters')?.classList.remove('hidden');
        renderTable();
      } catch (err) {
        DB.toast(`Gagal membaca Excel: ${err?.message || 'Format tidak didukung'}`, 'error');
      }
    };
    reader.readAsArrayBuffer(file);
  }

  function populateSheetFilter() {
    const sel = document.getElementById('imp-filter-sheet');
    if (!sel) return;

    const counts = new Map();
    for (const r of parsedRows) {
      counts.set(r.sheet, (counts.get(r.sheet) || 0) + 1);
    }

    let html = `<option value="">Semua Sheet (${parsedRows.length} baris)</option>`;
    for (const meta of SHEET_META) {
      const c = counts.get(meta.sheet) || 0;
      if (c > 0) {
        html += `<option value="${DB.esc(meta.sheet)}">${DB.esc(meta.sheet)} (${c})</option>`;
      }
    }
    sel.innerHTML = html;
    filterSheet = '';
    sel.value = '';
  }

  function onOptionChange() {
    const modeEl = document.getElementById('imp-code-mode');
    const recTx = document.getElementById('imp-record-tx')?.checked ?? false;
    document.getElementById('imp-tx-date-wrap')?.classList.toggle('hidden', !recTx);

    const newMode = modeEl?.value || 'AUTO';
    if (newMode !== codeMode) {
      codeMode = newMode;
      if (parsedRows.length > 0) {
        recomputeMatchesAndCodes(false);
        renderTable();
      }
    }
  }

  function onFilterChange() {
    filterSheet = document.getElementById('imp-filter-sheet')?.value || '';
    filterSearch = (document.getElementById('imp-filter-search')?.value || '').trim().toLowerCase();
    renderTable();
  }

  function selectPreset(mode) {
    for (const row of parsedRows) {
      if (mode === 'NONE') row.selected = false;
      else if (mode === 'ALL') row.selected = !row.existsInMaster;
      else if (mode === 'POSITIVE') row.selected = !row.existsInMaster && Number(row.stok) > 0;
    }
    renderTable();
  }

  function toggleRow(idx, checked) {
    if (!parsedRows[idx]) return;
    parsedRows[idx].selected = Boolean(checked);
    updateFooterSummary();
  }

  function updateField(idx, field, val) {
    const row = parsedRows[idx];
    if (!row) return;

    if (field === 'nama') {
      row.nama = String(val || '').trim();
    } else if (field === 'satuan') {
      row.satuan = String(val || '').trim() || 'Buah';
    } else if (field === 'stok') {
      row.stok = Math.max(0, parseNumber(val));
      const subEl = document.getElementById(`imp-sub-${idx}`);
      if (subEl) subEl.textContent = DB.formatRupiah(row.stok * row.harga);
    } else if (field === 'harga') {
      row.harga = Math.max(0, parseNumber(val));
      const subEl = document.getElementById(`imp-sub-${idx}`);
      if (subEl) subEl.textContent = DB.formatRupiah(row.stok * row.harga);
    }
    updateFooterSummary();
  }

  function updateFooterSummary() {
    const footer = document.getElementById('imp-footer-summary');
    const execBtn = document.getElementById('btn-imp-execute');

    const selected = parsedRows.filter((r) => r.selected && r.nama);
    const totalVal = selected.reduce((sum, r) => sum + Number(r.stok || 0) * Number(r.harga || 0), 0);

    if (footer) {
      if (parsedRows.length === 0) {
        footer.textContent = 'Belum ada file dipilih.';
      } else {
        footer.innerHTML = `<strong>${selected.length}</strong> dari ${parsedRows.length} barang dipilih • Total nilai: <strong class="text-emerald-700">${DB.formatRupiah(totalVal)}</strong>`;
      }
    }

    if (execBtn) {
      execBtn.disabled = selected.length === 0;
      execBtn.innerHTML = `<i data-lucide="download" class="w-4 h-4"></i> Impor ${selected.length} Barang`;
      if (window.lucide) lucide.createIcons();
    }
  }

  function renderTable() {
    const body = document.getElementById('imp-preview-body');
    const banner = document.getElementById('imp-stats-banner');
    if (!body) return;

    const totalPos = parsedRows.filter((r) => Number(r.stok) > 0).length;
    const totalExists = parsedRows.filter((r) => r.existsInMaster).length;

    if (banner) {
      banner.innerHTML = `
        <strong>${DB.esc(loadedFileName)}</strong>: ditemukan <strong>${parsedRows.length}</strong> barang
        (<strong>${totalPos}</strong> ber-saldo &gt; 0, <strong>${totalExists}</strong> sudah ada di Master Barang).
        ${duplicateCodeCount > 0 ? `<br/>• <strong>${duplicateCodeCount} baris</strong> memakai kode NUSP yang ter-copy sama di Excel → otomatis dibuatkan kode unik <code>.999.xxx</code> agar scan HP tidak bentrok.` : ''}
        ${duplicateNameCount > 0 ? `<br/>• <strong>${duplicateNameCount} baris</strong> punya nama sama di sheet yang sama (ditandai <em>Duplikat Excel</em>) — silakan centang yang memang diperlukan saja.` : ''}
      `;
    }

    const visibleIdx = [];
    for (let i = 0; i < parsedRows.length; i++) {
      const r = parsedRows[i];
      if (filterSheet && r.sheet !== filterSheet) continue;
      if (filterSearch) {
        const hay = `${r.nama} ${r.assignedKode} ${r.rawKode} ${r.sheet} ${r.jenis}`.toLowerCase();
        if (!hay.includes(filterSearch)) continue;
      }
      visibleIdx.push(i);
    }

    if (visibleIdx.length === 0) {
      body.innerHTML = '<div class="py-10 text-center text-sm text-slate-400">Tidak ada baris yang cocok dengan filter.</div>';
      updateFooterSummary();
      return;
    }

    const rowsHtml = visibleIdx
      .map((i) => {
        const r = parsedRows[i];
        const badges = [];
        if (r.existsInMaster) {
          badges.push('<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-semibold">Sudah Ada</span>');
        }
        if (r.isDupName) {
          badges.push('<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-semibold">Duplikat Excel</span>');
        }
        if (r.kodeSource === 'AUTO_UNIK') {
          badges.push('<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">Kode Baru</span>');
        }

        return `
          <tr class="${r.existsInMaster ? 'bg-slate-50/70' : 'hover:bg-amber-50/30'}">
            <td class="border border-slate-200 px-2 py-1.5 text-center">
              <input type="checkbox" ${r.selected ? 'checked' : ''} onchange="ImporExcel.toggleRow(${i}, this.checked)" class="rounded text-amber-600" />
            </td>
            <td class="border border-slate-200 px-2 py-1.5 text-[11px] whitespace-nowrap">
              <div class="font-semibold text-slate-700">${DB.esc(r.sheet)}</div>
              <div class="font-mono text-[10px] text-slate-500">${DB.esc(r.assignedKode)}</div>
            </td>
            <td class="border border-slate-200 px-2 py-1.5 min-w-[200px]">
              <input type="text" value="${DB.esc(r.nama)}" onchange="ImporExcel.updateField(${i}, 'nama', this.value)" class="w-full px-1.5 py-0.5 border border-transparent hover:border-slate-300 focus:border-amber-500 rounded text-xs font-medium bg-transparent focus:bg-white" />
              <div class="flex flex-wrap gap-1 mt-0.5">${badges.join('')}</div>
            </td>
            <td class="border border-slate-200 px-2 py-1.5 w-20">
              <input type="text" value="${DB.esc(r.satuan)}" onchange="ImporExcel.updateField(${i}, 'satuan', this.value)" class="w-full px-1.5 py-0.5 border border-slate-200 rounded text-xs text-center bg-white" />
            </td>
            <td class="border border-slate-200 px-2 py-1.5 w-20">
              <input type="number" min="0" value="${r.stok}" oninput="ImporExcel.updateField(${i}, 'stok', this.value)" class="w-full px-1.5 py-0.5 border border-slate-200 rounded text-xs text-right font-semibold bg-white" />
            </td>
            <td class="border border-slate-200 px-2 py-1.5 w-28">
              <input type="number" min="0" value="${r.harga}" oninput="ImporExcel.updateField(${i}, 'harga', this.value)" class="w-full px-1.5 py-0.5 border border-slate-200 rounded text-xs text-right bg-white" />
            </td>
            <td id="imp-sub-${i}" class="border border-slate-200 px-2 py-1.5 text-right text-xs font-medium whitespace-nowrap">
              ${DB.formatRupiah(r.stok * r.harga)}
            </td>
          </tr>
        `;
      })
      .join('');

    body.innerHTML = `
      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[760px]">
          <thead class="bg-slate-100 text-slate-700 sticky top-0">
            <tr>
              <th class="border border-slate-200 px-2 py-2 w-10">Pilih</th>
              <th class="border border-slate-200 px-2 py-2 text-left w-44">Sheet & Kode NUSP</th>
              <th class="border border-slate-200 px-2 py-2 text-left">Nama Barang (bisa diedit)</th>
              <th class="border border-slate-200 px-2 py-2 w-20">Satuan</th>
              <th class="border border-slate-200 px-2 py-2 w-20 text-right">Stok</th>
              <th class="border border-slate-200 px-2 py-2 w-28 text-right">Harga/Unit</th>
              <th class="border border-slate-200 px-2 py-2 w-28 text-right">Nilai</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    updateFooterSummary();
  }

  function executeImport() {
    const selected = parsedRows.filter((r) => r.selected && r.nama);
    if (selected.length === 0) {
      DB.toast('Pilih minimal 1 barang untuk diimpor.', 'warning');
      return;
    }

    const defaultRak = (document.getElementById('imp-default-rak')?.value || '').trim() || 'Gudang Utama';
    const recordTx = document.getElementById('imp-record-tx')?.checked ?? false;
    const txDateVal = document.getElementById('imp-tx-date')?.value || '';

    const data = DB.getData();
    const nowIso = new Date().toISOString();
    const txDateIso = txDateVal ? `${txDateVal}T08:00:00.000Z` : nowIso;
    const actor =
      data.profile.activeRole === 'SUPERVISOR'
        ? data.profile.supervisor
        : data.profile.operator;

    const usedCodes = new Set();
    for (const b of data.barang) {
      if (b.kode_sku) usedCodes.add(String(b.kode_sku).trim().toLowerCase());
      if (b.barcode) usedCodes.add(String(b.barcode).trim().toLowerCase());
    }

    let importedCount = 0;
    let txCount = 0;

    for (const row of selected) {
      let finalKode = row.assignedKode;
      if (!finalKode || usedCodes.has(finalKode.toLowerCase())) {
        let seq = 1;
        while (usedCodes.has(`${row.prefix}.999.${String(seq).padStart(3, '0')}`.toLowerCase())) {
          seq++;
        }
        finalKode = `${row.prefix}.999.${String(seq).padStart(3, '0')}`;
      }
      usedCodes.add(finalKode.toLowerCase());

      const brgId = DB.uid('brg');
      const stok = Math.max(0, Number(row.stok || 0));
      const harga = Math.max(0, Number(row.harga || 0));

      data.barang.push({
        id: brgId,
        kode_sku: finalKode,
        barcode: finalKode,
        nama_barang: row.nama,
        kategori: row.jenis,
        satuan: row.satuan || 'Buah',
        lokasi_rak: defaultRak,
        harga_satuan: harga,
        stok_saat_ini: stok,
        stok_minimal: 0,
        is_active: true,
        created_at: nowIso,
        updated_at: nowIso
      });
      importedCount++;

      if (recordTx && stok > 0) {
        data.transaksi.unshift({
          id: DB.uid('trx'),
          barang_id: brgId,
          sesi_opname_id: null,
          jenis_transaksi: 'MASUK',
          jumlah: stok,
          saldo_sebelum: 0,
          saldo_sesudah: stok,
          no_dokumen: 'SALDO-AWAL',
          keterangan: `Impor saldo awal dari ${loadedFileName}`,
          actor_name: actor,
          tanggal_transaksi: txDateIso
        });
        txCount++;
      }
    }

    DB.saveData();
    DB.refreshAll();
    closeModal();

    const txNote = txCount > 0 ? ` (${txCount} transaksi saldo awal tercatat)` : '';
    DB.toast(`Berhasil mengimpor ${importedCount} barang ke Master Barang${txNote}.`);
  }

  window.ImporExcel = {
    openModal,
    closeModal,
    handleFile,
    onOptionChange,
    onFilterChange,
    selectPreset,
    toggleRow,
    updateField,
    executeImport
  };

  document.addEventListener('DOMContentLoaded', injectUI);
})();
