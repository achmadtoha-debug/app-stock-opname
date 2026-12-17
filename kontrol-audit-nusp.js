(function () {
  // Logo Pemerintah Kota Salatiga (ekstrak langsung dari BA STOCK OPNAME 2026.xlsx)
  const LOGO_SALATIGA_B64 =
    'iVBORw0KGgoAAAANSUhEUgAAAMIAAAEUAQMAAABDP3v0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAgY0hSTQAAeiYAAICEAAD6AAAAgOgAAHUwAADqYAAAOpgAABdwnLpRPAAAAAZQTFRFAAAA////pdmf3QAAAAlwSFlzAAAh1QAAIdUBBJy0nQAACXVJREFUWMPt2E9sFNcZAPA3HstjJGvHLaowitlx1T/0VDZQNSbaepyIKjnBtacCIorVExAOGOF6ZjGSqRSxIB+CpcjbcmiPocqhrRR1xxhpQaLsNYiDx6xrNwqqZz0RO4vH7+v33pt5b9Zeq5eKQ5W18C7z25l573vf+94bE9jj5ZFv5Vt5rRKTLi+LS7czhLh7nvPaBBtOySQhVIe4aIGvB4mUgBKQYkNgRKlE01w04KJnJBhLhFikOKZ1iMZlgwsJzFEpeNBVQsziTll395LaLoFIX0fRax4T28+NSYnxoJIgl1cx6JS8EmpwWfITsWREp42aP0mMmUTGbCljBjCp+aKnNrg7BPYSc7cEqQQiok5WNCn2TDBpeLLVJn6R/WICHZIjKBYXHO1IScwlz2TYBC/Qvdebid1mSeV/erUdQp29JO4i4tD23mLvEvrfBPu3h2wti8OGkrhD6LndsiFud3sveXVwl7SE3B9WEonmtlr8bYZmZIzdmBgBYV8xqC0lKDKxgMeDmqWylLAoegdtLl5dyTCTWfzAIm7FG6lsrw+zxjUAWONiE3ZKUwQuJlZGhpjgZVnT4h5TSlsIdXiPY2Ku7xCoUh7QrsLfepREa4P8kC1G3cXZJ6XADzlCPMzDVD78IT807fDI+kTGLbqQ422btKpCnFReFYQ0yzxFAiJH4dVgnst6g0usSWn3L1hMyhFPkVjlTvPGp+zLND91mmfIhJLrX/BQTjvsVKydGfkOF2qXmTTbSh7cFre2ePKsxFKCBzP8Mjhm7PWUyhgE40ZW3oC6kj4uQzkWHTp0SY5cQAa49PdyOQjrSoa5EJ6IeDUl7tsZ2TYz8u7P95DmuZ/aSmJSkdLQTSsrKt8ac/msTJoy41fmsm2jfb0yBitLQ4lYInek+Pe1rHgqQ/z7PVnJ5I7f05uVQOWOn8QtkUjljk9GMz0FqmXko6zEDSnPx9ftzNVe9UsJCx0SqDwIj9dPZ6RJZdvCvy3IzrM5vqcsg+xpeOvTrFiGjHXzlmhuIsO6yiqSFTq6stFdYjs6v4eYGeklyXS3d1SkINfnpEPGJ6OSkyd5oxbe4wElduack3z+uJ7IKlPFLTfMpSRydFLlTnjzeEZiovKgefN4Ep1j4k1GtO3piYyIJsr7rHh9ifDL+Rnxh1PR2JhqGRlNhW2DY1UpAvK2FKw5uNFScbvMWl1jgleKejMygUJ1voDjfaYdVXfO26yHXBxYASmBd8pmiY6vcWz31ypDIi5+uv5XKhUpZ1hZSXYGJuTfqKvai9fgm/ZeQnSavyjHJzqKEpB+JJdo1GqrteSoZuOnEXG5+K2MzF2zQW5BpsztI7I/S9dtKmUgZ6tKUfvYxt4YPpnmVtlQcsf2sCc4qRloajX7Z+3eGAtz2+PX7DHk+rNy/94FPKKHj6M0DukMdkfG2YFjjz0hMm7P066MJ83L1JBfd0AmQ0ie/X8whUyGuF+QLKka8sIrZndomjpn7ZcHWe78jJB+GzrWubWzvPItEPIrLpGSj3j2zrvEu4rvi6qGrBdY5dO9M4Tg18FUudMaxeyNL2CK/AD3NzRvqrpz7wpKPOmSwxF+KIbVVL6+dcmCiF50yY/+inK1vSyjM9iq4C6kQMjIlybWELWarQ62TNzQFEgPeR/Fio5QO5UJtuawgI+bmPlb51PZJB+m8k4dUxI2pBg/NqHF5SzOCc/eoNUkq5iEXKZRsHNSZl0T2tEZJg7b1aRSDWpuGVcDNk0crDnEXE4lmihhYwmbWtMGL3NCqB1dXmLSlOLEibTn7vNzihp7QBTXScTL4U3xaprLVhh3Fra540zyBz7DVccXEo+fkrLtH/oMQPNQpjWskEeg7QiJg0MbQq7hE+RD80AiYG1GB1FKKKRowGLlE9gScnpzkosrZHaxBa+EnGoen5diQunLFmwm0i7Nf4WNZWUHo1n6dwgvE4k8LsnU0WavwktRTc9HIzd+wz6KqeMduAJrQv4U9w/sU4LzFV6k0keGWK0aEaIroT1CxHTzUP4hZI5eJINJ5dOYhPAolUkXN6QBOwkHwdda8EzIMyi+jxKN86Ic5cjlVB5B/tT3ktJnQHDFewvmhDyGsnkgEZ01xIS/JOLUzANViIR4l11srpBV57n5STU9ZxF/YELImv0vY7aa3qfEVojzQl6WV41aJT2nhMNDTwnZfC90jUra05m4BfGykPBS0zeqaXT+HF+S0r6CpRxTjwcbq8FV/qjBpRgN4Ih5YilZ3GhDsypk++9TOhacRSGe2YaVROLKcAHX5RKRsuQksvyk+EFGtqAnEVpv2NecdLQ9TP6jqZyKyg9TAQ8H4pukbTARm9edtD+eDs0XqRym2gwrAKyQgqe1al+l8jl/rPCwuDAh9crTVOYwZvjQPsrKLx7J23OpPIU4b4js7XF8KwIpmF2uLmTQrsMSHE5lFdfqEfg9XwDsCtbRI6lgfkPBKbCBm6na1KbnU8F5BHfsAQ0ruZ53Ij48QkIHWo9zJ/C4hwnuZaRtQ7hGzvAYLNJ+aFdT2a5CM3QncQ3W9aWowL6ZCJ79TXvx4IzmD+2fbTx32H2F0DrQqUbJ1wMt2l974rxUMgEbYxf+sEbIvmB/OW+tpvshDHZ0ZGFw8vCtvt8uLvaNaY+U7I/MB/22XhmbMkiv03yqZJ7ty3Pj1tj4QO8ghJ8reUSdpk8wsTVv8CysX1ayCk4YkUNhc5WUmvBkQslLp9p42Uu2QrfPiGChrmTTXl4P+UZoyIzhF2UlW9ZG3R8vsPsci6euVpRsl8P6i4JBcJW+TUdDW0lcb9ce5th86NPom2uOEjoRr3j7eOUjwbnHoASOATkxaOCCMDLjmfNZmYdbuUGsFs9I2bWPZ+UxpvPdHq1Pf3fKnb6UlVXH3+ff1fq07wZavJ6VTTvqKd595/BPjBt6u56VtkUL5h/Hje/bWi2sZCUusw33CeNcZEDDzgrFpco32TO9g6UrK6CLHfcMvt+BDvkd/iMXiGexXncIi0jESy+d6JQ1kZYOb0yHhBYkr7bdKdvlVMQYKGF/0xGvj6FT4E3Y8UFK0j+Iz+2UteTGUW2nJHGU70oiEXuo2TslvpQ0zdkpMCRafxx2yU1+maixWxom+71S2y1Nfmy9slvii+z3grNbaNFhT3mwW6CMAxGtdJMGNmvJ7CZRADBgdxNatONJ6CZgGiuN7rLkm2Z3CeIhu7tQy4PuAp65l3T81bND4P9a/gOv1djXhiCJEAAAAABJRU5ErkJggg==';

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

  const PIN_STORAGE_KEY = 'si_opname_supervisor_pin_v1';
  const MAX_AUDIT_LOGS = 800;

  const BULAN_PANJANG = [
    'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
    'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
  ];

  const ACTION_META = {
    TAMBAH_BARANG: { label: 'Tambah Barang', cls: 'bg-emerald-100 text-emerald-800' },
    EDIT_MASTER: { label: 'Edit Master / Harga', cls: 'bg-sky-100 text-sky-800' },
    TAUTKAN_NUSP: { label: 'Tautkan NUSP', cls: 'bg-indigo-100 text-indigo-800' },
    HAPUS_BARANG: { label: 'Hapus / Nonaktif', cls: 'bg-slate-200 text-slate-700' },
    KOREKSI_STOK_LANGSUNG: { label: 'Ubah Stok Langsung', cls: 'bg-amber-100 text-amber-800' },
    BUKA_KUNCI_STOK: { label: 'Buka Kunci Stok', cls: 'bg-rose-100 text-rose-800' }
  };

  const TRACKED_FIELDS = [
    { key: 'kode_sku', label: 'Kode NUSP' },
    { key: 'barcode', label: 'Barcode' },
    { key: 'nama_barang', label: 'Nama Barang' },
    { key: 'kategori', label: 'Kategori' },
    { key: 'satuan', label: 'Satuan' },
    { key: 'lokasi_rak', label: 'Lokasi Rak' },
    { key: 'harga_satuan', label: 'Harga Satuan', isMoney: true },
    { key: 'stok_minimal', label: 'Stok Minimal' },
    { key: 'is_active', label: 'Status Aktif' }
  ];

  let activeTab = 'NUSP'; // 'NUSP' | 'AUDIT' | 'KONTROL'
  let nuspFilterMode = 'TEMP'; // 'TEMP' | 'NON_NUSP' | 'ALL'
  let nuspListSearch = '';
  let auditFilterAction = 'ALL';
  let auditSearch = '';

  let snapshotBarang = new Map();
  let snapshotTxIds = new Set();
  let suppressAudit = false;

  let unlockedEditOnce = false;
  let lastClickedEditBarangId = '';
  let activeEditStockEl = null;
  let activeEditBarangId = '';
  let modalObserverTimer = null;

  let nuspCatalog = null; // Array<{ kode, uraian, satuan }>
  let nuspCatalogSource = '';
  let nuspLoading = false;
  let nuspLoadError = '';
  let pickerTargetBarangId = '';
  let pickerQuery = '';
  let pickerUsePrefix = true;
  let pickerTimer = null;
  let lastPickerHits = []; // [{ safeKode, uraian, satuan }]
  let remappedIdsSession = new Set();

  // ==================== KONFIGURASI & UTILITAS ====================

  function getOfficialConfig() {
    const prof = DB.getData()?.profile || {};
    return { ...DEFAULT_OFFICIAL, ...(prof.baOfficial || {}) };
  }

  function getControlConfig() {
    const prof = DB.getData()?.profile || {};
    const saved = prof.kontrolAuditConfig || {};
    return {
      lockDirectStockEdit: saved.lockDirectStockEdit !== undefined ? Boolean(saved.lockDirectStockEdit) : true,
      requirePinToUnlock: saved.requirePinToUnlock !== undefined ? Boolean(saved.requirePinToUnlock) : true,
      autoLogMasterChanges: saved.autoLogMasterChanges !== undefined ? Boolean(saved.autoLogMasterChanges) : true
    };
  }

  function saveControlConfig(partial) {
    const data = DB.getData();
    data.profile.kontrolAuditConfig = { ...getControlConfig(), ...partial };
    suppressAudit = true;
    try {
      DB.saveData();
    } finally {
      suppressAudit = false;
    }
  }

  function ensureAuditArray(data) {
    if (!Array.isArray(data.audit_logs)) {
      data.audit_logs = [];
    }
    return data.audit_logs;
  }

  function getRoleAndActor() {
    const prof = DB.getData()?.profile || {};
    const role = prof.activeRole === 'SUPERVISOR' ? 'SUPERVISOR' : 'OPERATOR';
    const actor = role === 'SUPERVISOR' ? prof.supervisor || 'Supervisor' : prof.operator || 'Operator';
    return { role, actor };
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

  function getActiveBarang() {
    return (DB.getData()?.barang || [])
      .filter((b) => b.is_active !== false)
      .slice()
      .sort((a, b) => String(a.nama_barang || '').localeCompare(String(b.nama_barang || ''), 'id'));
  }

  function isTempCode(kode) {
    return /\.999\.\d+/i.test(String(kode || '').trim());
  }

  function isStandardNuspFormat(kode) {
    return /^\d+(\.\d+){5,}$/.test(String(kode || '').trim()) && !isTempCode(kode);
  }

  function formatWaktu(iso) {
    if (!iso) return '-';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '-';
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${dd}/${mm}/${yy} ${hh}:${mi}`;
  }

  function formatTanggalUpper(dInput) {
    const d = dInput ? new Date(dInput) : new Date();
    if (isNaN(d.getTime())) return '';
    return `${String(d.getDate()).padStart(2, '0')} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`;
  }

  function toLocalDateStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getSelectedPaperSize() {
    const val = document.getElementById('an-paper-size')?.value || 'FOLIO';
    return val === 'A4' ? 'A4' : 'FOLIO';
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

  function formatFieldVal(fieldDef, val) {
    if (val === undefined || val === null || val === '') return '-';
    if (fieldDef.key === 'is_active') return val === false ? 'Nonaktif' : 'Aktif';
    if (fieldDef.isMoney) return DB.formatRupiah(Number(val || 0));
    return String(val);
  }

  // ==================== SNAPSHOT & AUDIT LOGGER ====================

  function cloneBarangLite(b) {
    return {
      id: b.id,
      kode_sku: String(b.kode_sku || ''),
      barcode: String(b.barcode || ''),
      nama_barang: String(b.nama_barang || ''),
      kategori: String(b.kategori || ''),
      satuan: String(b.satuan || ''),
      lokasi_rak: String(b.lokasi_rak || ''),
      harga_satuan: Number(b.harga_satuan || 0),
      stok_saat_ini: Number(b.stok_saat_ini || 0),
      stok_minimal: Number(b.stok_minimal || 0),
      is_active: b.is_active !== false
    };
  }

  function takeSnapshot() {
    try {
      const data = DB.getData();
      const nextMap = new Map();
      for (const b of data?.barang || []) {
        if (b && b.id) nextMap.set(b.id, cloneBarangLite(b));
      }
      const nextTx = new Set();
      for (const t of data?.transaksi || []) {
        if (t && t.id) nextTx.add(t.id);
      }
      snapshotBarang = nextMap;
      snapshotTxIds = nextTx;
    } catch {
      // Abaikan bila DB belum siap
    }
  }

  function pushAuditLog(entry) {
    const data = DB.getData();
    const logs = ensureAuditArray(data);
    const { role, actor } = getRoleAndActor();
    logs.unshift({
      id: DB.uid('aud'),
      timestamp: new Date().toISOString(),
      aksi: entry.aksi || 'EDIT_MASTER',
      barang_id: entry.barang_id || '',
      kode_sku: entry.kode_sku || '',
      nama_barang: entry.nama_barang || '',
      ringkasan: entry.ringkasan || '',
      detail_perubahan: Array.isArray(entry.detail_perubahan) ? entry.detail_perubahan : [],
      actor_name: entry.actor_name || actor,
      role: entry.role || role
    });
    if (logs.length > MAX_AUDIT_LOGS) {
      logs.length = MAX_AUDIT_LOGS;
    }
  }

  function detectAndLogDiffs() {
    const cfg = getControlConfig();
    if (!cfg.autoLogMasterChanges || suppressAudit) {
      takeSnapshot();
      return;
    }

    const data = DB.getData();
    const currentBarang = data?.barang || [];
    const currentTx = data?.transaksi || [];

    const txChangedBarangIds = new Set();
    for (const t of currentTx) {
      if (!t || !t.id) continue;
      if (!snapshotTxIds.has(t.id) && t.barang_id) {
        txChangedBarangIds.add(t.barang_id);
      }
    }
    if (snapshotTxIds.size > 0 && currentTx.length < snapshotTxIds.size) {
      // Saat batal SBBK / Undo / Tutup Buku, hindari penandaan edit stok manual palsu
      for (const b of currentBarang) {
        txChangedBarangIds.add(b.id);
      }
    }

    const currentIds = new Set();
    for (const rawB of currentBarang) {
      if (!rawB || !rawB.id) continue;
      currentIds.add(rawB.id);
      const curr = cloneBarangLite(rawB);
      const prev = snapshotBarang.get(curr.id);

      if (!prev) {
        pushAuditLog({
          aksi: 'TAMBAH_BARANG',
          barang_id: curr.id,
          kode_sku: curr.kode_sku,
          nama_barang: curr.nama_barang,
          ringkasan: `Barang baru ditambahkan (Stok: ${curr.stok_saat_ini} ${curr.satuan}, Harga: ${DB.formatRupiah(curr.harga_satuan)})`
        });
        continue;
      }

      const diffs = [];
      for (const fd of TRACKED_FIELDS) {
        if (prev[fd.key] !== curr[fd.key]) {
          diffs.push({
            field: fd.key,
            label: fd.label,
            lama: prev[fd.key],
            baru: curr[fd.key],
            text: `${fd.label}: ${formatFieldVal(fd, prev[fd.key])} → ${formatFieldVal(fd, curr[fd.key])}`
          });
        }
      }

      if (diffs.length > 0) {
        const deactivated = diffs.some((d) => d.field === 'is_active' && d.baru === false);
        pushAuditLog({
          aksi: deactivated ? 'HAPUS_BARANG' : 'EDIT_MASTER',
          barang_id: curr.id,
          kode_sku: curr.kode_sku,
          nama_barang: curr.nama_barang,
          ringkasan: diffs.map((d) => d.text).join(' | '),
          detail_perubahan: diffs.map((d) => ({ field: d.field, label: d.label, lama: d.lama, baru: d.baru }))
        });
      }

      if (prev.stok_saat_ini !== curr.stok_saat_ini && !txChangedBarangIds.has(curr.id)) {
        pushAuditLog({
          aksi: 'KOREKSI_STOK_LANGSUNG',
          barang_id: curr.id,
          kode_sku: curr.kode_sku,
          nama_barang: curr.nama_barang,
          ringkasan: `Stok berubah tanpa mutasi tercatat: ${prev.stok_saat_ini} → ${curr.stok_saat_ini} ${curr.satuan}`,
          detail_perubahan: [
            { field: 'stok_saat_ini', label: 'Stok Master', lama: prev.stok_saat_ini, baru: curr.stok_saat_ini }
          ]
        });
      }
    }

    for (const [oldId, prev] of snapshotBarang.entries()) {
      if (!currentIds.has(oldId)) {
        pushAuditLog({
          aksi: 'HAPUS_BARANG',
          barang_id: oldId,
          kode_sku: prev.kode_sku,
          nama_barang: prev.nama_barang,
          ringkasan: `Data barang dihapus permanen (Stok terakhir: ${prev.stok_saat_ini} ${prev.satuan})`
        });
      }
    }

    takeSnapshot();
  }

  // ==================== KUNCI EDIT STOK LANGSUNG (MASTER BARANG) ====================

  function isOurInjectedModal(el) {
    return Boolean(
      el.closest(
        '#modal-audit-nusp, #modal-ba-resmi, #modal-kartu-stok, #modal-impor-excel, #modal-rekap-18, #modal-stok-menipis, #modal-tutup-buku, #modal-sbbk-keranjang, #modal-pin-auth, #modal-pin-setup, #modal-pin-recovery, #modal-mutasi-scanner, #modal-print-barcode'
      )
    );
  }

  function findMasterBarangEditContext() {
    const forms = Array.from(document.querySelectorAll('form'));
    for (const form of forms) {
      if (isOurInjectedModal(form)) continue;
      if (form.id === 'form-mutasi') continue;
      const style = window.getComputedStyle(form);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      if (form.closest('.hidden')) continue;

      const inputs = Array.from(form.querySelectorAll('input, select, textarea'));
      const stockInput = inputs.find((inp) => {
        if (inp.type === 'hidden' || inp.type === 'checkbox') return false;
        const sig = `${inp.id} ${inp.name} ${inp.placeholder}`.toLowerCase();
        return /stok_saat_ini|barang-stok$|edit-stok|\bstok awal\b|\bstok saat ini\b|\bstok\b/.test(sig) &&
               !/minimal|min|reorder/.test(sig);
      });
      if (!stockInput) continue;

      const hasMasterFields = inputs.some((inp) =>
        /nama_barang|nama-barang|barang-nama|kode_sku|kode-sku|barang-sku|barang-kode|harga/.test(
          `${inp.id} ${inp.name}`.toLowerCase()
        )
      );
      if (!hasMasterFields) continue;

      const idInput = inputs.find(
        (inp) => inp.type === 'hidden' && /barang.*id|^id$|edit.*id/i.test(`${inp.id} ${inp.name}`)
      );
      const modalWrap = form.closest('[id*="modal"], [class*="fixed"]');
      const heading = modalWrap?.querySelector('h2, h3, h4')?.textContent || '';
      const rawIdVal = (idInput?.value || '').trim();
      const isEdit = Boolean(rawIdVal) || /\bedit\b|\bubah\b/i.test(heading);
      const resolvedId = rawIdVal || (isEdit ? lastClickedEditBarangId : '');

      return { form, stockInput, isEdit, barangId: resolvedId };
    }
    return null;
  }

  function removeLockNotice() {
    document.getElementById('master-stock-lock-notice')?.remove();
  }

  function applyStockLockToEditModal() {
    const ctx = findMasterBarangEditContext();
    if (!ctx) {
      if (activeEditStockEl) {
        activeEditStockEl.readOnly = false;
        activeEditStockEl.classList.remove('bg-slate-100', 'text-slate-500', 'cursor-not-allowed');
        activeEditStockEl = null;
      }
      activeEditBarangId = '';
      unlockedEditOnce = false;
      removeLockNotice();
      return;
    }

    const { stockInput, isEdit, barangId } = ctx;
    const cfg = getControlConfig();
    activeEditStockEl = stockInput;
    activeEditBarangId = barangId;

    if (!isEdit || !cfg.lockDirectStockEdit || unlockedEditOnce) {
      stockInput.readOnly = false;
      stockInput.classList.remove('bg-slate-100', 'text-slate-500', 'cursor-not-allowed');
      if (isEdit && unlockedEditOnce && !document.getElementById('master-stock-lock-notice')) {
        const note = document.createElement('div');
        note.id = 'master-stock-lock-notice';
        note.className = 'mt-1 p-2 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900';
        note.innerHTML = 'Kunci stok dibuka sementara untuk penyimpanan ini saja. Perubahan akan dicatat di <strong>Catatan Audit</strong>.';
        stockInput.insertAdjacentElement('afterend', note);
      } else if (!isEdit || !cfg.lockDirectStockEdit) {
        removeLockNotice();
      }
      return;
    }

    stockInput.readOnly = true;
    stockInput.classList.add('bg-slate-100', 'text-slate-500', 'cursor-not-allowed');

    if (!document.getElementById('master-stock-lock-notice')) {
      const note = document.createElement('div');
      note.id = 'master-stock-lock-notice';
      note.className = 'mt-1 p-2 rounded-lg bg-slate-100 border border-slate-300 text-[11px] text-slate-700 space-y-1.5';
      note.innerHTML = `
        <p class="flex items-start gap-1.5">
          <i data-lucide="lock" class="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5"></i>
          <span>Stok dikunci agar tetap klop dengan <strong>Kartu Stok (28.b)</strong>. Ubah jumlah stok melalui <strong>Mutasi</strong>, <strong>Keranjang SBBK</strong>, atau <strong>Stock Opname</strong>.</span>
        </p>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="KontrolAuditNusp.requestTempUnlockStock()" class="px-2 py-1 rounded bg-white border border-slate-300 hover:bg-amber-50 hover:border-amber-300 text-[10px] font-semibold text-slate-700">
            Buka Kunci Sementara${cfg.requirePinToUnlock && isPinEnabled() ? ' (PIN)' : ''}
          </button>
          <button type="button" onclick="KontrolAuditNusp.jumpToMutasiFromLock()" class="px-2 py-1 rounded bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-semibold">
            Ke Menu Mutasi
          </button>
        </div>
      `;
      stockInput.insertAdjacentElement('afterend', note);
      if (window.lucide) lucide.createIcons();
    }
  }

  function requestTempUnlockStock() {
    const cfg = getControlConfig();
    const doUnlock = () => {
      unlockedEditOnce = true;
      const brg = (DB.getData()?.barang || []).find((b) => b.id === activeEditBarangId);
      suppressAudit = true;
      try {
        pushAuditLog({
          aksi: 'BUKA_KUNCI_STOK',
          barang_id: activeEditBarangId,
          kode_sku: brg?.kode_sku || '',
          nama_barang: brg?.nama_barang || '',
          ringkasan: 'Kunci edit stok langsung dibuka sementara pada form Master Barang.'
        });
        DB.saveData();
      } finally {
        suppressAudit = false;
      }
      removeLockNotice();
      applyStockLockToEditModal();
      activeEditStockEl?.focus();
      DB.toast('Kunci stok dibuka sementara untuk penyimpanan kali ini.', 'info');
    };

    if (cfg.requirePinToUnlock && isPinEnabled()) {
      verifyWithPinIfEnabled(
        'Buka Kunci Edit Stok',
        'Masukkan PIN Supervisor untuk mengedit angka stok secara langsung.',
        doUnlock
      );
    } else {
      if (!confirm('Buka kunci edit stok langsung? Sebaiknya perubahan stok tetap melalui Mutasi / SBBK / Stock Opname agar Kartu Stok 28.b tetap sinkron.')) {
        return;
      }
      doUnlock();
    }
  }

  function jumpToMutasiFromLock() {
    const id = activeEditBarangId;
    const ctx = findMasterBarangEditContext();
    const modalWrap = ctx?.form?.closest('[id*="modal"], [class*="fixed"]');
    const cancelBtn = modalWrap?.querySelector('button[onclick*="close"], button[type="button"]');
    if (cancelBtn) cancelBtn.click();
    DB.switchPage('mutasi');
    if (id) {
      setTimeout(() => {
        const sel = document.getElementById('mutasi-barang-id');
        if (sel) sel.value = id;
        window.MasterApp?.checkMutasiFreeze?.();
      }, 100);
    }
  }

  function handleCaptureSubmitMaster(ev) {
    const form = ev.target;
    if (!form || isOurInjectedModal(form) || form.id === 'form-mutasi') return;

    const ctx = findMasterBarangEditContext();
    if (!ctx || ctx.form !== form) return;

    const cfg = getControlConfig();
    if (ctx.isEdit && cfg.lockDirectStockEdit && !unlockedEditOnce) {
      const targetId = ctx.barangId || activeEditBarangId;
      const oldBrg = (DB.getData()?.barang || []).find((b) => b.id === targetId);
      if (oldBrg) {
        const curVal = Number(ctx.stockInput.value);
        if (Number.isFinite(curVal) && curVal !== Number(oldBrg.stok_saat_ini || 0)) {
          ctx.stockInput.value = String(oldBrg.stok_saat_ini || 0);
          DB.toast('Perubahan stok langsung diblokir (dikunci). Gunakan Mutasi / SBBK / Opname.', 'warning');
        }
      }
    }

    setTimeout(() => {
      unlockedEditOnce = false;
      removeLockNotice();
    }, 120);
  }

  function handleCaptureClickEditBarang(ev) {
    const btn = ev.target?.closest?.('#page-barang button');
    if (!btn) return;
    const oc = String(btn.getAttribute('onclick') || '');
    const m = oc.match(/(?:openBarangModal|editBarang)\(\s*['"]([^'"]+)['"]/i);
    if (m) {
      lastClickedEditBarangId = m[1];
      unlockedEditOnce = false;
    } else if (/openBarangModal\(\s*\)/i.test(oc)) {
      lastClickedEditBarangId = '';
      unlockedEditOnce = false;
    }
  }

  // ==================== CEK KONSISTENSI MASTER VS MUTASI ====================

  function buildConsistencyCheck() {
    const data = DB.getData();
    const active = getActiveBarang();
    const txByBarang = new Map();

    for (const tx of data?.transaksi || []) {
      if (!tx || !tx.barang_id) continue;
      if (!txByBarang.has(tx.barang_id)) txByBarang.set(tx.barang_id, []);
      txByBarang.get(tx.barang_id).push(tx);
    }

    const rows = [];
    for (const b of active) {
      const list = (txByBarang.get(b.id) || []).slice().sort((a, c) => {
        return new Date(a.tanggal_transaksi || 0) - new Date(c.tanggal_transaksi || 0);
      });
      if (list.length === 0) continue;

      const lastTx = list[list.length - 1];
      const masterStok = Number(b.stok_saat_ini || 0);
      let ledgerStok = null;

      if (hasValidNumber(lastTx.saldo_sesudah)) {
        ledgerStok = Number(lastTx.saldo_sesudah);
      } else {
        const first = list[0];
        const startSaldo = hasValidNumber(first.saldo_sebelum) ? Number(first.saldo_sebelum) : 0;
        ledgerStok = startSaldo + list.reduce((s, t) => s + getTxDelta(t), 0);
      }

      const selisih = masterStok - ledgerStok;
      rows.push({
        brg: b,
        txCount: list.length,
        masterStok,
        ledgerStok,
        selisih,
        lastTxDate: lastTx.tanggal_transaksi || ''
      });
    }

    return {
      checkedCount: rows.length,
      mismatchRows: rows.filter((r) => r.selisih !== 0),
      allRows: rows
    };
  }

  // ==================== KATALOG NUSP RESMI ====================

  function normalizeCatalogEntries(raw) {
    let arr = [];
    if (Array.isArray(raw)) {
      arr = raw;
    } else if (raw && typeof raw === 'object') {
      const candidateKey = ['items', 'data', 'katalog', 'catalog', 'rows'].find((k) => Array.isArray(raw[k]));
      if (candidateKey) arr = raw[candidateKey];
      else arr = Object.values(raw).filter((v) => v && typeof v === 'object');
    }

    const out = [];
    for (const item of arr) {
      if (Array.isArray(item)) {
        const kode = String(item[0] || '').trim();
        const uraian = String(item[1] || '').trim();
        const satuan = String(item[2] || '').trim();
        if (kode && uraian) out.push({ kode, uraian, satuan });
      } else if (item && typeof item === 'object') {
        const kode = String(item.kode || item.nusp || item.kode_nusp || item.code || item.kode_barang || '').trim();
        const uraian = String(item.uraian || item.nama || item.nama_barang || item.name || item.deskripsi || '').trim();
        const satuan = String(item.satuan || item.unit || '').trim();
        if (kode && uraian) out.push({ kode, uraian, satuan });
      }
    }
    return out;
  }

  async function ensureNuspCatalogLoaded(forceReload = false) {
    if (nuspCatalog && nuspCatalog.length > 0 && !forceReload) return true;
    if (nuspLoading) return false;

    nuspLoading = true;
    nuspLoadError = '';
    try {
      const resp = await fetch('nusp-katalog.json', { cache: 'default' });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const json = await resp.json();
      const parsed = normalizeCatalogEntries(json);
      if (parsed.length === 0) {
        throw new Error('Format isi nusp-katalog.json tidak dikenali.');
      }
      nuspCatalog = parsed;
      nuspCatalogSource = `nusp-katalog.json (${parsed.length.toLocaleString('id-ID')} kode)`;
      return true;
    } catch (err) {
      nuspLoadError = `Belum bisa memuat otomatis nusp-katalog.json (${err?.message || 'tidak ditemukan'}). Anda tetap bisa ketik kode manual atau muat file JSON katalog dari komputer.`;
      return false;
    } finally {
      nuspLoading = false;
    }
  }

  function handleLocalCatalogFile(input) {
    const file = input?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(String(ev.target.result || '[]'));
        const parsed = normalizeCatalogEntries(json);
        if (parsed.length === 0) {
          DB.toast('Tidak ditemukan pasangan kode & uraian NUSP di file JSON tersebut.', 'warning');
          return;
        }
        nuspCatalog = parsed;
        nuspCatalogSource = `${file.name} (${parsed.length.toLocaleString('id-ID')} kode)`;
        nuspLoadError = '';
        DB.toast(`Katalog dimuat: ${parsed.length.toLocaleString('id-ID')} kode NUSP.`);
        renderPickerResults();
      } catch (err) {
        DB.toast(`Gagal membaca file JSON: ${err?.message || 'format tidak valid'}`, 'error');
      }
    };
    reader.readAsText(file);
  }

  function getPrefixFromTempCode(kode) {
    const m = String(kode || '').match(/^(1\.1\.7\.\d{2}\.\d{2}\.\d{2})/);
    if (m) return m[1];
    const parts = String(kode || '').split('.');
    if (parts.length >= 6) return parts.slice(0, 6).join('.');
    return '';
  }

  function tokenize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .split(' ')
      .filter((t) => t.length >= 2);
  }

  function getCatalogSuggestions(brg, queryText, usePrefix) {
    if (!nuspCatalog || nuspCatalog.length === 0) return [];
    const prefix = usePrefix ? getPrefixFromTempCode(brg?.kode_sku) : '';
    const qTokens = tokenize(queryText);
    const nameTokens = tokenize(brg?.nama_barang);

    const results = [];
    for (const entry of nuspCatalog) {
      if (prefix && !entry.kode.startsWith(prefix)) continue;

      const hay = `${entry.kode} ${entry.uraian}`.toLowerCase();
      if (qTokens.length > 0 && !qTokens.every((tk) => hay.includes(tk))) continue;

      let score = 0;
      const uLow = entry.uraian.toLowerCase();
      if (queryText && uLow.includes(queryText.trim().toLowerCase())) score += 10;
      for (const nt of nameTokens) {
        if (uLow.includes(nt)) score += 3;
      }
      if (entry.satuan) score += 0.5;
      results.push({ entry, score });
    }

    results.sort((a, b) => b.score - a.score || a.entry.kode.localeCompare(b.entry.kode));
    return results.slice(0, 50).map((r) => r.entry);
  }

  function applyNuspMapping(barangId, newKodeRaw, newSatuanRaw, syncBarcode, uraianRef) {
    const newKode = String(newKodeRaw || '').trim();
    if (!newKode) {
      DB.toast('Kode NUSP baru tidak boleh kosong.', 'warning');
      return;
    }

    const data = DB.getData();
    const brg = data.barang.find((b) => b.id === barangId);
    if (!brg) return;

    const frozenMap = DB.getFrozenBarangMap ? DB.getFrozenBarangMap() : {};
    if (frozenMap[brg.id]) {
      DB.toast(`Tidak bisa mengubah kode: ${brg.nama_barang} sedang terkunci (Freeze Opname).`, 'error');
      return;
    }

    const duplicate = data.barang.find(
      (b) =>
        b.id !== brg.id &&
        b.is_active !== false &&
        (String(b.kode_sku || '').trim().toLowerCase() === newKode.toLowerCase() ||
          (syncBarcode && String(b.barcode || '').trim().toLowerCase() === newKode.toLowerCase()))
    );

    if (duplicate) {
      DB.toast(`Kode "${newKode}" sudah dipakai oleh "${duplicate.nama_barang}". Gunakan kode lain atau tambah akhiran pembeda (-01, -02).`, 'error');
      return;
    }

    const oldKode = String(brg.kode_sku || '');
    const oldBarcode = String(brg.barcode || '');
    const oldSatuan = String(brg.satuan || '');

    const details = [{ field: 'kode_sku', label: 'Kode NUSP', lama: oldKode, baru: newKode }];
    brg.kode_sku = newKode;
    if (syncBarcode || !oldBarcode || oldBarcode === oldKode) {
      if (oldBarcode !== newKode) {
        details.push({ field: 'barcode', label: 'Barcode', lama: oldBarcode, baru: newKode });
      }
      brg.barcode = newKode;
    }

    const satClean = String(newSatuanRaw || '').trim();
    if (satClean && satClean.toLowerCase() !== oldSatuan.toLowerCase()) {
      details.push({ field: 'satuan', label: 'Satuan', lama: oldSatuan, baru: satClean });
      brg.satuan = satClean;
    }
    brg.updated_at = new Date().toISOString();

    suppressAudit = true;
    try {
      pushAuditLog({
        aksi: 'TAUTKAN_NUSP',
        barang_id: brg.id,
        kode_sku: newKode,
        nama_barang: brg.nama_barang,
        ringkasan: `${oldKode || '(kosong)'} → ${newKode}${uraianRef ? ` (${uraianRef})` : ''}`,
        detail_perubahan: details
      });
      DB.saveData();
    } finally {
      suppressAudit = false;
    }

    remappedIdsSession.add(brg.id);
    pickerTargetBarangId = '';
    lastPickerHits = [];
    DB.refreshAll();
    renderModal();
    DB.toast(`Kode NUSP "${brg.nama_barang}" diperbarui menjadi ${newKode}.`);
  }

  function suggestUniqueSuffix(baseCode) {
    const data = DB.getData();
    const used = new Set();
    for (const b of data?.barang || []) {
      if (b.is_active === false) continue;
      if (b.kode_sku) used.add(String(b.kode_sku).trim().toLowerCase());
      if (b.barcode) used.add(String(b.barcode).trim().toLowerCase());
    }
    let idx = 1;
    while (true) {
      const candidate = `${baseCode}-${String(idx).padStart(2, '0')}`;
      if (!used.has(candidate.toLowerCase())) return candidate;
      idx++;
    }
  }

  // ==================== UI INJECTION ====================

  function injectUI() {
    // 1. Tombol Audit & NUSP di toolbar Master Barang
    if (!document.getElementById('btn-barang-audit-nusp')) {
      const addBtn =
        document.querySelector('#page-barang button[onclick*="openBarangModal"]') ||
        Array.from(document.querySelectorAll('#page-barang button')).find((b) =>
          /tambah barang/i.test(b.textContent || '')
        );

      const btn = document.createElement('button');
      btn.id = 'btn-barang-audit-nusp';
      btn.type = 'button';
      btn.onclick = () => window.KontrolAuditNusp.openModal('NUSP');
      btn.className =
        'inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium rounded-lg';
      btn.innerHTML =
        '<i data-lucide="shield-alert" class="w-4 h-4"></i> Audit & NUSP <span id="badge-temp-nusp" class="ml-0.5 px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[11px] font-bold">0</span>';

      if (addBtn && addBtn.parentElement) {
        addBtn.parentElement.classList.add('flex-wrap');
        addBtn.parentElement.insertBefore(btn, addBtn);
      } else {
        const pageBarang = document.getElementById('page-barang');
        if (pageBarang) {
          const wrap = document.createElement('div');
          wrap.className = 'mb-3 flex justify-end';
          wrap.appendChild(btn);
          pageBarang.insertBefore(wrap, pageBarang.firstChild);
        }
      }
    }

    // 2. Kartu Kontrol Edit Stok, Audit Logs & Mapping NUSP di Pengaturan & Backup
    const pagePengaturan = document.getElementById('page-pengaturan');
    if (pagePengaturan && !document.getElementById('card-kontrol-audit-nusp')) {
      const card = document.createElement('div');
      card.id = 'card-kontrol-audit-nusp';
      card.className = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3';
      const anchor =
        document.getElementById('card-tutup-buku') ||
        document.getElementById('card-pin-supervisor') ||
        document.getElementById('cloud-settings-card');
      if (anchor) anchor.insertAdjacentElement('afterend', card);
      else pagePengaturan.appendChild(card);
    }

    // 3. Modal Utama Audit, Kunci Stok & Tautkan NUSP Resmi
    if (!document.getElementById('modal-audit-nusp')) {
      const modal = document.createElement('div');
      modal.id = 'modal-audit-nusp';
      modal.className =
        'no-print hidden fixed inset-0 z-[64] bg-slate-900/80 flex items-center justify-center p-2 md:p-4';
      modal.innerHTML = `
        <div class="bg-white rounded-xl max-w-5xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden">
          <div class="p-3.5 md:p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-900">Kontrol Stok, Catatan Audit & Tautkan NUSP Resmi</h3>
              <p class="text-xs text-slate-500">Kunci edit stok manual, pantau riwayat perubahan data master/harga, dan rapikan kode sementara <code>.999.xxx</code> ke Katalog NUSP Kota Salatiga.</p>
            </div>
            <button type="button" onclick="KontrolAuditNusp.closeModal()" class="text-slate-400 hover:text-slate-700 p-1">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="px-3.5 md:px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div class="flex flex-wrap gap-1.5">
              <button id="an-tab-NUSP" type="button" onclick="KontrolAuditNusp.setTab('NUSP')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Tautkan NUSP
              </button>
              <button id="an-tab-AUDIT" type="button" onclick="KontrolAuditNusp.setTab('AUDIT')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Catatan Audit
              </button>
              <button id="an-tab-KONTROL" type="button" onclick="KontrolAuditNusp.setTab('KONTROL')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                Kunci & Konsistensi
              </button>
            </div>
            <div class="flex items-center gap-1.5 text-xs">
              <span class="text-slate-600 font-medium">Kertas:</span>
              <select id="an-paper-size" class="px-2 py-1 border border-slate-300 rounded-lg bg-white text-xs font-medium">
                <option value="FOLIO">F4 / Folio (215 × 330 mm)</option>
                <option value="A4">A4 (210 × 297 mm)</option>
              </select>
            </div>
          </div>

          <div id="an-modal-body" class="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 min-h-[300px]"></div>
          <div id="an-modal-footer" class="p-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (window.lucide) lucide.createIcons();
  }

  function updateWidgetsAndBadges() {
    injectUI();
    const active = getActiveBarang();
    const tempCount = active.filter((b) => isTempCode(b.kode_sku)).length;
    const logsCount = ensureAuditArray(DB.getData()).length;
    const cfg = getControlConfig();

    const badge = document.getElementById('badge-temp-nusp');
    if (badge) {
      badge.textContent = String(tempCount);
      badge.className =
        tempCount > 0
          ? 'ml-0.5 px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 text-[11px] font-bold'
          : 'ml-0.5 px-1.5 py-0.2 rounded-full bg-emerald-400 text-slate-950 text-[11px] font-bold';
    }

    const card = document.getElementById('card-kontrol-audit-nusp');
    if (card) {
      card.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-semibold text-slate-900 flex items-center gap-2">
              <i data-lucide="shield-alert" class="w-4 h-4 text-slate-700"></i>
              Kunci Edit Stok, Catatan Audit & Tautkan NUSP
            </h3>
            <p class="text-xs text-slate-500 mt-0.5">
              Kunci edit stok langsung: <strong>${cfg.lockDirectStockEdit ? 'Aktif' : 'Nonaktif'}</strong> •
              Kode sementara <code>.999.xxx</code>: <strong>${tempCount}</strong> item •
              Catatan audit: <strong>${logsCount}</strong> log.
            </p>
          </div>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.lockDirectStockEdit ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
            ${cfg.lockDirectStockEdit ? 'Stok Terkunci' : 'Stok Terbuka'}
          </span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="KontrolAuditNusp.openModal('NUSP')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="link-2" class="w-3.5 h-3.5"></i> Tautkan NUSP (${tempCount})
          </button>
          <button type="button" onclick="KontrolAuditNusp.openModal('AUDIT')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
            <i data-lucide="clipboard-list" class="w-3.5 h-3.5"></i> Lihat Catatan Audit (${logsCount})
          </button>
          <button type="button" onclick="KontrolAuditNusp.openModal('KONTROL')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg">
            <i data-lucide="lock" class="w-3.5 h-3.5"></i> Pengaturan Kunci & Cek Selisih
          </button>
        </div>
      `;
    }

    if (window.lucide) lucide.createIcons();
  }

  // ==================== MODAL RENDER ====================

  function openModal(tab = 'NUSP') {
    injectUI();
    activeTab = tab === 'AUDIT' || tab === 'KONTROL' ? tab : 'NUSP';
    if (activeTab === 'NUSP') {
      ensureNuspCatalogLoaded().then((ok) => {
        if (ok && pickerTargetBarangId) renderPickerResults();
      });
    }
    renderModal();
    document.getElementById('modal-audit-nusp')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeModal() {
    pickerTargetBarangId = '';
    lastPickerHits = [];
    document.getElementById('modal-audit-nusp')?.classList.add('hidden');
  }

  function setTab(tab) {
    activeTab = tab === 'AUDIT' || tab === 'KONTROL' ? tab : 'NUSP';
    if (activeTab === 'NUSP' && !nuspCatalog) {
      ensureNuspCatalogLoaded().then((ok) => {
        if (ok && pickerTargetBarangId) renderPickerResults();
      });
    }
    renderModal();
  }

  function renderModal() {
    const body = document.getElementById('an-modal-body');
    const footer = document.getElementById('an-modal-footer');
    if (!body || !footer) return;

    const active = getActiveBarang();
    const tempCount = active.filter((b) => isTempCode(b.kode_sku)).length;
    const logsCount = ensureAuditArray(DB.getData()).length;
    const activeCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white transition';
    const idleCls = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition';

    const tNusp = document.getElementById('an-tab-NUSP');
    const tAudit = document.getElementById('an-tab-AUDIT');
    const tKontrol = document.getElementById('an-tab-KONTROL');
    if (tNusp) {
      tNusp.textContent = `Tautkan NUSP (${tempCount})`;
      tNusp.className = activeTab === 'NUSP' ? activeCls : idleCls;
    }
    if (tAudit) {
      tAudit.textContent = `Catatan Audit (${logsCount})`;
      tAudit.className = activeTab === 'AUDIT' ? activeCls : idleCls;
    }
    if (tKontrol) {
      tKontrol.className = activeTab === 'KONTROL' ? activeCls : idleCls;
    }

    if (activeTab === 'NUSP') renderNuspTab(body, footer);
    else if (activeTab === 'AUDIT') renderAuditTab(body, footer);
    else renderKontrolTab(body, footer);

    if (window.lucide) lucide.createIcons();
  }

  // -------------------- TAB 1: TAUTKAN NUSP RESMI --------------------

  function setNuspFilter(mode) {
    nuspFilterMode = mode;
    renderModal();
  }

  function onNuspSearch(val) {
    nuspListSearch = val || '';
    renderModal();
  }

  async function openPickerForItem(barangId) {
    if (pickerTargetBarangId === barangId) {
      pickerTargetBarangId = '';
      lastPickerHits = [];
      renderModal();
      return;
    }
    pickerTargetBarangId = barangId;
    const brg = getActiveBarang().find((b) => b.id === barangId);
    pickerQuery = '';
    pickerUsePrefix = Boolean(getPrefixFromTempCode(brg?.kode_sku));
    renderModal();

    if (!nuspCatalog) {
      await ensureNuspCatalogLoaded();
    }
    renderPickerResults();
  }

  function onPickerQueryInput(val) {
    pickerQuery = val || '';
    if (pickerTimer) clearTimeout(pickerTimer);
    pickerTimer = setTimeout(() => renderPickerResults(), 150);
  }

  function onPickerPrefixToggle(checked) {
    pickerUsePrefix = Boolean(checked);
    renderPickerResults();
  }

  function renderPickerResults() {
    const box = document.getElementById('an-picker-results');
    if (!box) return;

    const brg = getActiveBarang().find((b) => b.id === pickerTargetBarangId);
    if (!brg) return;

    if (nuspLoading) {
      box.innerHTML = '<div class="py-6 text-center text-xs text-slate-500">Memuat katalog NUSP Kota Salatiga...</div>';
      return;
    }

    if (!nuspCatalog || nuspCatalog.length === 0) {
      box.innerHTML = `
        <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
          <p>${DB.esc(nuspLoadError || 'Katalog nusp-katalog.json belum termuat.')}</p>
          <label class="inline-flex items-center gap-2 cursor-pointer font-semibold">
            <span>Muat manual file JSON katalog:</span>
            <input type="file" accept=".json" onchange="KontrolAuditNusp.handleLocalCatalogFile(this)" class="text-[11px]" />
          </label>
        </div>
      `;
      return;
    }

    const hits = getCatalogSuggestions(brg, pickerQuery, pickerUsePrefix);
    const usedMap = new Map();
    for (const b of getActiveBarang()) {
      if (b.id !== brg.id && b.kode_sku) {
        usedMap.set(String(b.kode_sku).trim().toLowerCase(), b.nama_barang);
      }
    }

    if (hits.length === 0) {
      lastPickerHits = [];
      box.innerHTML = `<div class="py-5 text-center text-xs text-slate-500">Tidak ada kode yang cocok. Coba hapus centang <em>Khusus kelompok</em> atau gunakan kata kunci yang lebih singkat.</div>`;
      return;
    }

    lastPickerHits = hits.map((h) => {
      const clashName = usedMap.get(h.kode.toLowerCase()) || '';
      const safeKode = clashName ? suggestUniqueSuffix(h.kode) : h.kode;
      return { kode: h.kode, safeKode, clashName, uraian: h.uraian, satuan: h.satuan || '' };
    });

    box.innerHTML = `
      <div class="max-h-60 overflow-y-auto divide-y divide-slate-100 border border-indigo-200 rounded-lg bg-white">
        ${lastPickerHits
          .map((item, idx) => `
            <div class="p-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 hover:bg-indigo-50/40 text-xs">
              <div class="min-w-0">
                <div class="font-mono text-[11px] font-bold text-indigo-700">
                  ${DB.esc(item.kode)}
                  ${item.clashName ? `<span class="ml-1 font-sans px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px]">Dipakai: ${DB.esc(item.clashName)}</span>` : ''}
                </div>
                <div class="text-slate-800 font-medium">${DB.esc(item.uraian)}</div>
                ${item.satuan ? `<div class="text-[10px] text-slate-500">Satuan katalog: ${DB.esc(item.satuan)}</div>` : ''}
              </div>
              <button
                type="button"
                onclick="KontrolAuditNusp.pickCatalogIndex(${idx})"
                class="px-2.5 py-1.5 rounded-lg ${item.clashName ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-[11px] font-semibold shrink-0"
              >
                ${item.clashName ? `Pakai ${DB.esc(item.safeKode.slice(-3))}` : 'Pilih Kode'}
              </button>
            </div>
          `)
          .join('')}
      </div>
    `;
  }

  function pickCatalogIndex(idx) {
    const chosen = lastPickerHits[idx];
    if (!chosen || !pickerTargetBarangId) return;
    const syncBc = document.getElementById('an-sync-barcode')?.checked ?? true;
    const syncSat = document.getElementById('an-sync-satuan')?.checked ?? false;
    applyNuspMapping(
      pickerTargetBarangId,
      chosen.safeKode,
      syncSat ? chosen.satuan : '',
      syncBc,
      chosen.uraian
    );
  }

  function submitManualMapping(event, barangId) {
    event.preventDefault();
    const kodeBaru = (document.getElementById('an-manual-nusp')?.value || '').trim();
    const syncBc = document.getElementById('an-sync-barcode')?.checked ?? true;
    applyNuspMapping(barangId, kodeBaru, '', syncBc, 'Input manual');
  }

  function renderNuspTab(body, footer) {
    const active = getActiveBarang();
    const tempItems = active.filter((b) => isTempCode(b.kode_sku));
    const nonNuspItems = active.filter((b) => !isStandardNuspFormat(b.kode_sku));

    let base = tempItems;
    if (nuspFilterMode === 'NON_NUSP') base = nonNuspItems;
    else if (nuspFilterMode === 'ALL') base = active;

    const q = nuspListSearch.trim().toLowerCase();
    const filtered = q
      ? base.filter((b) =>
          [b.nama_barang, b.kode_sku, b.kategori, b.barcode].join(' ').toLowerCase().includes(q)
        )
      : base;

    const remappedBanner =
      remappedIdsSession.size > 0
        ? `<div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2">
            <span><strong>${remappedIdsSession.size} barang</strong> baru saja ditautkan ke kode NUSP baru. Riwayat mutasi & Kartu Stok tetap aman; jangan lupa <strong>cetak ulang stiker QR/Barcode</strong> barang tersebut.</span>
            <button type="button" onclick="KontrolAuditNusp.openBarcodePrint()" class="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold shrink-0">Cetak Barcode NUSP</button>
          </div>`
        : '';

    const rowsHtml =
      filtered.length === 0
        ? `<tr><td colspan="5" class="border border-slate-200 px-3 py-8 text-center text-slate-500 text-xs">
            ${nuspFilterMode === 'TEMP' ? 'Semua kode sementara <code>.999.xxx</code> sudah rapi!' : 'Tidak ada barang yang cocok dengan filter.'}
           </td></tr>`
        : filtered
            .map((b) => {
              const isTemp = isTempCode(b.kode_sku);
              const isOpen = pickerTargetBarangId === b.id;
              const prefix = getPrefixFromTempCode(b.kode_sku);

              const pickerRow = isOpen
                ? `<tr class="bg-indigo-50/50">
                    <td colspan="5" class="border border-indigo-200 p-3 space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <p class="font-bold text-indigo-950">Tautkan "${DB.esc(b.nama_barang)}" ke Katalog NUSP</p>
                        <span class="text-[10px] text-indigo-700">${DB.esc(nuspCatalogSource || 'Menyiapkan katalog...')}</span>
                      </div>

                      <form onsubmit="KontrolAuditNusp.submitManualMapping(event, '${DB.esc(b.id)}')" class="flex flex-wrap gap-1.5 text-xs">
                        <input id="an-manual-nusp" type="text" placeholder="Ketik langsung Kode NUSP resmi (mis. 1.1.7.01.03.01.001.005)" class="flex-1 min-w-[200px] px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-mono text-xs" />
                        <button type="submit" class="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shrink-0">Simpan Manual</button>
                      </form>

                      <div class="flex flex-wrap items-center gap-3 text-[11px] text-slate-700">
                        <label class="inline-flex items-center gap-1.5 cursor-pointer">
                          <input id="an-sync-barcode" type="checkbox" checked class="rounded text-indigo-600" />
                          <span>Samakan barcode scanner dengan Kode NUSP baru</span>
                        </label>
                        <label class="inline-flex items-center gap-1.5 cursor-pointer">
                          <input id="an-sync-satuan" type="checkbox" class="rounded text-indigo-600" />
                          <span>Ikut sesuaikan satuan dari katalog</span>
                        </label>
                      </div>

                      <div class="pt-1 border-t border-indigo-200/70 space-y-2">
                        <div class="flex flex-wrap items-center gap-2 text-xs">
                          <input type="text" value="${DB.esc(pickerQuery)}" oninput="KontrolAuditNusp.onPickerQueryInput(this.value)" placeholder="Cari di katalog NUSP (nama barang atau kode)..." class="flex-1 min-w-[200px] px-2.5 py-1.5 border border-indigo-300 rounded-lg bg-white text-xs" />
                          ${
                            prefix
                              ? `<label class="inline-flex items-center gap-1.5 text-[11px] text-indigo-900 cursor-pointer shrink-0">
                                  <input type="checkbox" ${pickerUsePrefix ? 'checked' : ''} onchange="KontrolAuditNusp.onPickerPrefixToggle(this.checked)" class="rounded text-indigo-600" />
                                  <span>Khusus <code>${DB.esc(prefix)}</code></span>
                                 </label>`
                              : ''
                          }
                        </div>
                        <div id="an-picker-results"></div>
                      </div>
                    </td>
                  </tr>`
                : '';

              return `
                <tr class="${isOpen ? 'bg-indigo-50/40' : 'hover:bg-slate-50'}">
                  <td class="border border-slate-200 px-2.5 py-1.5">
                    <div class="font-semibold text-slate-900">${DB.esc(b.nama_barang)}</div>
                    <div class="text-[10px] text-slate-500">${DB.esc(b.kategori || '-')}</div>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 font-mono text-[11px] whitespace-nowrap">
                    <span class="${isTemp ? 'text-amber-700 font-bold' : 'text-slate-700'}">${DB.esc(b.kode_sku || '-')}</span>
                    ${isTemp ? '<span class="ml-1 font-sans px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">SEMENTARA</span>' : ''}
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5 text-center">${DB.esc(b.satuan || '-')}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-right font-semibold">${Number(b.stok_saat_ini || 0).toLocaleString('id-ID')}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-center whitespace-nowrap">
                    <button type="button" onclick="KontrolAuditNusp.openPickerForItem('${DB.esc(b.id)}')" class="px-2.5 py-1 rounded-lg ${isOpen ? 'bg-slate-200 text-slate-700' : 'bg-indigo-600 hover:bg-indigo-700 text-white'} text-[11px] font-semibold">
                      ${isOpen ? 'Tutup' : 'Cari NUSP'}
                    </button>
                  </td>
                </tr>
                ${pickerRow}
              `;
            })
            .join('');

    body.innerHTML = `
      ${remappedBanner}

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="KontrolAuditNusp.setNuspFilter('TEMP')" class="px-2.5 py-1.5 rounded-lg font-semibold ${nuspFilterMode === 'TEMP' ? 'bg-amber-600 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
            Sementara .999 (${tempItems.length})
          </button>
          <button type="button" onclick="KontrolAuditNusp.setNuspFilter('NON_NUSP')" class="px-2.5 py-1.5 rounded-lg font-semibold ${nuspFilterMode === 'NON_NUSP' ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
            Belum Standar (${nonNuspItems.length})
          </button>
          <button type="button" onclick="KontrolAuditNusp.setNuspFilter('ALL')" class="px-2.5 py-1.5 rounded-lg font-semibold ${nuspFilterMode === 'ALL' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
            Semua Barang (${active.length})
          </button>
        </div>
        <input type="text" value="${DB.esc(nuspListSearch)}" oninput="KontrolAuditNusp.onNuspSearch(this.value)" placeholder="Cari barang..." class="px-3 py-1.5 border border-slate-300 rounded-lg bg-white sm:w-52" />
      </div>

      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[660px]">
          <thead class="bg-slate-100 text-slate-700">
            <tr>
              <th class="border border-slate-200 px-2.5 py-2 text-left">Nama Barang & Kelompok</th>
              <th class="border border-slate-200 px-2 py-2 text-left w-52">Kode Saat Ini</th>
              <th class="border border-slate-200 px-2 py-2 w-16">Satuan</th>
              <th class="border border-slate-200 px-2 py-2 w-16 text-right">Stok</th>
              <th class="border border-slate-200 px-2 py-2 w-24 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    footer.innerHTML = `
      <span class="text-xs text-slate-500">Riwayat mutasi & Kartu Stok tetap aman saat kode diganti (terhubung lewat ID internal).</span>
      <button type="button" onclick="KontrolAuditNusp.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">Tutup</button>
    `;

    if (pickerTargetBarangId) renderPickerResults();
  }

  // -------------------- TAB 2: CATATAN AUDIT (AUDIT LOGS) --------------------

  function setAuditFilter(key, val) {
    if (key === 'action') auditFilterAction = val;
    else if (key === 'search') auditSearch = val;
    renderModal();
  }

  function getFilteredAuditLogs() {
    const logs = ensureAuditArray(DB.getData());
    const q = auditSearch.trim().toLowerCase();
    return logs.filter((lg) => {
      if (auditFilterAction !== 'ALL' && lg.aksi !== auditFilterAction) return false;
      if (q) {
        const hay = [lg.nama_barang, lg.kode_sku, lg.ringkasan, lg.actor_name, lg.aksi]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderAuditTab(body, footer) {
    const allLogs = ensureAuditArray(DB.getData());
    const filtered = getFilteredAuditLogs();

    const cntMaster = allLogs.filter((l) => l.aksi === 'EDIT_MASTER').length;
    const cntNusp = allLogs.filter((l) => l.aksi === 'TAUTKAN_NUSP').length;
    const cntWarn = allLogs.filter((l) => l.aksi === 'KOREKSI_STOK_LANGSUNG' || l.aksi === 'BUKA_KUNCI_STOK').length;

    const rowsHtml =
      filtered.length === 0
        ? '<tr><td colspan="5" class="border border-slate-200 px-3 py-8 text-center text-slate-400 italic">Belum ada catatan audit. Setiap perubahan harga, nama, kode NUSP, atau stok akan tercatat otomatis di sini.</td></tr>'
        : filtered
            .map((lg) => {
              const meta = ACTION_META[lg.aksi] || { label: lg.aksi, cls: 'bg-slate-100 text-slate-700' };
              return `
                <tr class="hover:bg-slate-50">
                  <td class="border border-slate-200 px-2 py-1.5 whitespace-nowrap text-[11px] text-slate-600">${DB.esc(formatWaktu(lg.timestamp))}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-center whitespace-nowrap">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${meta.cls}">${DB.esc(meta.label)}</span>
                  </td>
                  <td class="border border-slate-200 px-2 py-1.5">
                    <div class="font-semibold text-slate-900">${DB.esc(lg.nama_barang || '-')}</div>
                    <div class="font-mono text-[10px] text-slate-500">${DB.esc(lg.kode_sku || '-')}</div>
                  </td>
                  <td class="border border-slate-200 px-2.5 py-1.5 text-[11px] text-slate-700">${DB.esc(lg.ringkasan || '-')}</td>
                  <td class="border border-slate-200 px-2 py-1.5 text-[11px] whitespace-nowrap">
                    <div class="font-semibold text-slate-800">${DB.esc(lg.actor_name || '-')}</div>
                    <div class="text-[10px] text-slate-400">${DB.esc(lg.role || '-')}</div>
                  </td>
                </tr>
              `;
            })
            .join('');

    body.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div class="p-2.5 rounded-lg border border-slate-200 bg-white">
          <p class="text-[11px] text-slate-500">Total Catatan</p>
          <p class="text-base font-bold text-slate-900">${allLogs.length}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-sky-200 bg-sky-50/50">
          <p class="text-[11px] text-sky-800">Edit Master / Harga</p>
          <p class="text-base font-bold text-sky-900">${cntMaster}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-indigo-200 bg-indigo-50/50">
          <p class="text-[11px] text-indigo-800">Tautkan NUSP</p>
          <p class="text-base font-bold text-indigo-900">${cntNusp}</p>
        </div>
        <div class="p-2.5 rounded-lg border border-amber-200 bg-amber-50/50">
          <p class="text-[11px] text-amber-800">Ubah Stok / Buka Kunci</p>
          <p class="text-base font-bold text-amber-900">${cntWarn}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <select onchange="KontrolAuditNusp.setAuditFilter('action', this.value)" class="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
          <option value="ALL" ${auditFilterAction === 'ALL' ? 'selected' : ''}>Semua Jenis Aktivitas</option>
          ${Object.entries(ACTION_META)
            .map(
              ([k, m]) =>
                `<option value="${k}" ${auditFilterAction === k ? 'selected' : ''}>${DB.esc(m.label)}</option>`
            )
            .join('')}
        </select>
        <input type="text" value="${DB.esc(auditSearch)}" oninput="KontrolAuditNusp.setAuditFilter('search', this.value)" placeholder="Cari barang, kode, petugas, atau isi log..." class="sm:col-span-2 px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
      </div>

      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full text-xs border-collapse min-w-[740px]">
          <thead class="bg-slate-100 text-slate-700">
            <tr>
              <th class="border border-slate-200 px-2 py-2 w-28">Waktu</th>
              <th class="border border-slate-200 px-2 py-2 w-32">Aksi</th>
              <th class="border border-slate-200 px-2 py-2 text-left w-48">Barang</th>
              <th class="border border-slate-200 px-2.5 py-2 text-left">Detail Perubahan</th>
              <th class="border border-slate-200 px-2 py-2 text-left w-28">Petugas</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    footer.innerHTML = `
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="KontrolAuditNusp.requestClearOldLogs()" class="px-3 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold">
          Pangkas Log Lama
        </button>
        <span class="text-[11px] text-slate-500">Maks. ${MAX_AUDIT_LOGS} log terbaru tersimpan otomatis.</span>
      </div>
      <div class="flex flex-wrap justify-end gap-2">
        <button type="button" onclick="KontrolAuditNusp.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">Tutup</button>
        <button type="button" onclick="KontrolAuditNusp.printAudit()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
          <i data-lucide="printer" class="w-4 h-4"></i> Cetak / PDF
        </button>
        <button type="button" onclick="KontrolAuditNusp.downloadAuditExcel()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
          <i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Excel (.xlsx)
        </button>
      </div>
    `;
  }

  function requestClearOldLogs() {
    const logs = ensureAuditArray(DB.getData());
    if (logs.length <= 100) {
      DB.toast('Jumlah log masih ringan (≤ 100 catatan). Tidak perlu dipangkas.', 'info');
      return;
    }
    verifyWithPinIfEnabled(
      'Pangkas Catatan Audit',
      'Masukkan PIN Supervisor untuk menghapus log lama (menyisakan 100 log terbaru).',
      () => {
        if (!confirm(`Hapus ${logs.length - 100} catatan audit paling lama dan sisakan 100 catatan terbaru? (Disarankan unduh Excel terlebih dahulu.)`)) {
          return;
        }
        suppressAudit = true;
        try {
          DB.getData().audit_logs = logs.slice(0, 100);
          DB.saveData();
        } finally {
          suppressAudit = false;
        }
        renderModal();
        updateWidgetsAndBadges();
        DB.toast('Catatan audit lama berhasil dipangkas.');
      }
    );
  }

  // -------------------- TAB 3: KUNCI EDIT STOK & CEK KONSISTENSI --------------------

  function toggleControlOption(key, checked) {
    const apply = () => {
      saveControlConfig({ [key]: Boolean(checked) });
      updateWidgetsAndBadges();
      renderModal();
      DB.toast('Pengaturan kontrol stok & audit disimpan.', 'info');
    };

    if (key === 'lockDirectStockEdit' && !checked && isPinEnabled()) {
      verifyWithPinIfEnabled(
        'Nonaktifkan Kunci Edit Stok',
        'Masukkan PIN Supervisor untuk membuka edit stok langsung di Master Barang.',
        apply
      );
      renderModal();
      return;
    }
    apply();
  }

  function openKartuFromAudit(barangId) {
    if (!window.KartuStok) {
      DB.toast('Modul Kartu Stok belum terpasang.', 'warning');
      return;
    }
    closeModal();
    window.KartuStok.openModal('KARTU', barangId);
  }

  function renderKontrolTab(body, footer) {
    const cfg = getControlConfig();
    const check = buildConsistencyCheck();

    const mismatchHtml =
      check.mismatchRows.length === 0
        ? `<div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
            <strong>Semua sinkron!</strong> Dari <strong>${check.checkedCount}</strong> barang yang memiliki riwayat transaksi, seluruh angka stok di Master Barang cocok dengan saldo akhir Kartu Stok (28.b).
           </div>`
        : `<div class="space-y-2">
            <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
              Ditemukan <strong>${check.mismatchRows.length} barang</strong> yang stok Masternya berbeda dari saldo akhir riwayat mutasi (<code>28.b</code>).
            </div>
            <div class="overflow-x-auto rounded-lg border border-slate-200">
              <table class="w-full text-xs border-collapse min-w-[600px]">
                <thead class="bg-slate-100 text-slate-700">
                  <tr>
                    <th class="border border-slate-200 px-2.5 py-2 text-left">Barang</th>
                    <th class="border border-slate-200 px-2 py-2 w-24 text-right">Stok Master</th>
                    <th class="border border-slate-200 px-2 py-2 w-24 text-right">Saldo 28.b</th>
                    <th class="border border-slate-200 px-2 py-2 w-20 text-right">Selisih</th>
                    <th class="border border-slate-200 px-2 py-2 w-24 text-center">Periksa</th>
                  </tr>
                </thead>
                <tbody>
                  ${check.mismatchRows
                    .map(
                      (r) => `
                    <tr class="hover:bg-amber-50/40">
                      <td class="border border-slate-200 px-2.5 py-1.5">
                        <div class="font-semibold text-slate-900">${DB.esc(r.brg.nama_barang)}</div>
                        <div class="font-mono text-[10px] text-slate-500">${DB.esc(r.brg.kode_sku || '-')} • ${r.txCount} transaksi</div>
                      </td>
                      <td class="border border-slate-200 px-2 py-1.5 text-right font-bold">${r.masterStok.toLocaleString('id-ID')}</td>
                      <td class="border border-slate-200 px-2 py-1.5 text-right">${r.ledgerStok.toLocaleString('id-ID')}</td>
                      <td class="border border-slate-200 px-2 py-1.5 text-right font-bold ${r.selisih > 0 ? 'text-emerald-700' : 'text-red-600'}">${r.selisih > 0 ? `+${r.selisih}` : r.selisih}</td>
                      <td class="border border-slate-200 px-2 py-1.5 text-center">
                        <button type="button" onclick="KontrolAuditNusp.openKartuFromAudit('${DB.esc(r.brg.id)}')" class="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-semibold">Kartu Stok</button>
                      </td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>`;

    body.innerHTML = `
      <div class="space-y-2.5 text-xs">
        <label class="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer">
          <input type="checkbox" ${cfg.lockDirectStockEdit ? 'checked' : ''} onchange="KontrolAuditNusp.toggleControlOption('lockDirectStockEdit', this.checked)" class="mt-0.5 rounded text-slate-900" />
          <span>
            <strong class="text-slate-900">Kunci Edit Stok Langsung di Master Barang</strong><br />
            <span class="text-slate-500">Saat mengedit barang yang sudah ada, angka stok menjadi terkunci (read-only) agar semua perubahan stok wajib melewati Mutasi, Keranjang SBBK, atau Stock Opname. (Menambah barang baru tetap bisa mengisi stok awal.)</span>
          </span>
        </label>

        <label class="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer">
          <input type="checkbox" ${cfg.requirePinToUnlock ? 'checked' : ''} onchange="KontrolAuditNusp.toggleControlOption('requirePinToUnlock', this.checked)" class="mt-0.5 rounded text-slate-900" />
          <span>
            <strong class="text-slate-900">Wajibkan PIN Supervisor untuk Buka Kunci Stok Sementara</strong><br />
            <span class="text-slate-500">Hanya aktif bila PIN Pengaman Supervisor sudah diaktifkan pada perangkat ini.</span>
          </span>
        </label>

        <label class="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer">
          <input type="checkbox" ${cfg.autoLogMasterChanges ? 'checked' : ''} onchange="KontrolAuditNusp.toggleControlOption('autoLogMasterChanges', this.checked)" class="mt-0.5 rounded text-slate-900" />
          <span>
            <strong class="text-slate-900">Catat Otomatis Perubahan Master & Harga ke Audit Logs</strong><br />
            <span class="text-slate-500">Merekam waktu, nama petugas, dan nilai sebelum → sesudah setiap kali nama barang, harga satuan, satuan, rak, kode NUSP, atau status berubah.</span>
          </span>
        </label>
      </div>

      <div class="pt-2 border-t border-slate-200 space-y-2">
        <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wide">Cek Konsistensi: Master Barang vs Kartu Stok (28.b)</h4>
        ${mismatchHtml}
      </div>
    `;

    footer.innerHTML = `
      <span class="text-xs text-slate-500">${check.checkedCount} barang bermutasi diperiksa • ${check.mismatchRows.length} selisih ditemukan.</span>
      <button type="button" onclick="KontrolAuditNusp.closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">Tutup</button>
    `;
  }

  // ==================== EKSPOR EXCEL & CETAK AUDIT LOGS ====================

  async function downloadAuditExcel() {
    if (typeof ExcelJS === 'undefined') {
      DB.toast('Library ExcelJS belum termuat. Coba refresh halaman.', 'error');
      return;
    }

    const logs = getFilteredAuditLogs();
    if (logs.length === 0) {
      DB.toast('Belum ada catatan audit untuk diekspor.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const paperSize = getSelectedPaperSize() === 'A4' ? 9 : 14;
    const tglUpper = formatTanggalUpper(new Date());

    const wb = new ExcelJS.Workbook();
    wb.creator = 'SI-OPNAME Bakesbangpol Kota Salatiga';
    const ws = wb.addWorksheet('Catatan Audit', {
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
      { width: 17 }, // B: Waktu
      { width: 20 }, // C: Aksi
      { width: 22 }, // D: Kode NUSP
      { width: 28 }, // E: Nama Barang
      { width: 46 }, // F: Detail Perubahan
      { width: 18 }, // G: Petugas
      { width: 13 }  // H: Peran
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
      ws.mergeCells(`B${kl.row}:H${kl.row}`);
      const c = ws.getCell(`B${kl.row}`);
      c.value = kl.text;
      c.font = kl.font;
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      ws.getRow(kl.row).height = kl.height;
    }
    ws.getRow(6).height = 8;
    for (let c = 1; c <= 8; c++) {
      ws.getCell(6, c).border = { bottom: { style: 'double', color: { argb: 'FF000000' } } };
    }

    ws.mergeCells('A8:H8');
    ws.getCell('A8').value = 'CATATAN AUDIT PERUBAHAN DATA MASTER & KONTROL STOK';
    ws.getCell('A8').font = { name: 'Arial', size: 12, bold: true, underline: true };
    ws.getCell('A8').alignment = { horizontal: 'center', vertical: 'middle' };

    ws.mergeCells('A9:H9');
    ws.getCell('A9').value = `Dicetak per ${tglUpper} (${logs.length} catatan)`;
    ws.getCell('A9').font = { name: 'Arial', size: 9.5, italic: true };
    ws.getCell('A9').alignment = { horizontal: 'center', vertical: 'middle' };

    const headers = ['NO', 'WAKTU', 'JENIS AKSI', 'KODE NUSP', 'NAMA BARANG', 'DETAIL PERUBAHAN', 'PETUGAS', 'PERAN'];
    ws.getRow(11).height = 20;
    for (let c = 1; c <= 8; c++) {
      const cell = ws.getCell(11, c);
      cell.value = headers[c - 1];
      cell.font = { name: 'Calibri', size: 10, bold: true };
      cell.alignment = { horizontal: 'center', vertical: 'middle' };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
      cell.border = {
        top: { style: 'medium' },
        bottom: { style: 'medium' },
        left: c === 1 ? { style: 'medium' } : { style: 'thin' },
        right: c === 8 ? { style: 'medium' } : { style: 'thin' }
      };
    }

    logs.forEach((lg, idx) => {
      const r = 12 + idx;
      const isLast = idx === logs.length - 1;
      const meta = ACTION_META[lg.aksi] || { label: lg.aksi };
      ws.getRow(r).height = 18;
      ws.getCell(r, 1).value = idx + 1;
      ws.getCell(r, 2).value = formatWaktu(lg.timestamp);
      ws.getCell(r, 3).value = meta.label;
      ws.getCell(r, 4).value = lg.kode_sku || '-';
      ws.getCell(r, 5).value = lg.nama_barang || '-';
      ws.getCell(r, 6).value = lg.ringkasan || '-';
      ws.getCell(r, 7).value = lg.actor_name || '-';
      ws.getCell(r, 8).value = lg.role || '-';

      for (let c = 1; c <= 8; c++) {
        const cell = ws.getCell(r, c);
        cell.font = { name: 'Calibri', size: 9.5 };
        cell.alignment = {
          horizontal: c === 1 || c === 2 || c === 3 || c === 8 ? 'center' : 'left',
          vertical: 'middle',
          wrapText: c === 5 || c === 6
        };
        cell.border = {
          top: { style: 'dotted' },
          bottom: isLast ? { style: 'medium' } : { style: 'dotted' },
          left: c === 1 ? { style: 'medium' } : { style: 'thin' },
          right: c === 8 ? { style: 'medium' } : { style: 'thin' }
        };
      }
    });

    const sigRow = 12 + logs.length + 2;
    ws.mergeCells(`F${sigRow}:H${sigRow}`);
    ws.getCell(`F${sigRow}`).value = `${cfg.kota},  ${tglUpper}`;
    ws.getCell(`F${sigRow}`).alignment = { horizontal: 'center' };
    ws.mergeCells(`B${sigRow + 1}:D${sigRow + 1}`);
    ws.getCell(`B${sigRow + 1}`).value = 'PENGURUS BARANG PENGGUNA';
    ws.getCell(`B${sigRow + 1}`).alignment = { horizontal: 'center' };
    ws.mergeCells(`F${sigRow + 1}:H${sigRow + 1}`);
    ws.getCell(`F${sigRow + 1}`).value = 'PEMBANTU PENGURUS BARANG PENGGUNA';
    ws.getCell(`F${sigRow + 1}`).alignment = { horizontal: 'center' };
    ws.mergeCells(`B${sigRow + 5}:D${sigRow + 5}`);
    ws.getCell(`B${sigRow + 5}`).value = cfg.pihak1Nama;
    ws.getCell(`B${sigRow + 5}`).alignment = { horizontal: 'center' };
    ws.getCell(`B${sigRow + 5}`).font = { name: 'Calibri', size: 10, bold: true, underline: true };
    ws.mergeCells(`F${sigRow + 5}:H${sigRow + 5}`);
    ws.getCell(`F${sigRow + 5}`).value = cfg.pembantuNama;
    ws.getCell(`F${sigRow + 5}`).alignment = { horizontal: 'center' };
    ws.getCell(`F${sigRow + 5}`).font = { name: 'Calibri', size: 10, bold: true, underline: true };
    ws.mergeCells(`B${sigRow + 6}:D${sigRow + 6}`);
    ws.getCell(`B${sigRow + 6}`).value = `NIP. ${cfg.pihak1Nip}`;
    ws.getCell(`B${sigRow + 6}`).alignment = { horizontal: 'center' };
    ws.mergeCells(`F${sigRow + 6}:H${sigRow + 6}`);
    ws.getCell(`F${sigRow + 6}`).value = `NIP. ${cfg.pembantuNip}`;
    ws.getCell(`F${sigRow + 6}`).alignment = { horizontal: 'center' };

    const buffer = await wb.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const filename = `AUDIT-LOGS-${toLocalDateStr()}.xlsx`;
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    DB.toast(`File ${filename} berhasil diunduh (kertas ${paperSize === 14 ? 'F4/Folio' : 'A4'}).`);
  }

  function printAudit() {
    const logs = getFilteredAuditLogs();
    if (logs.length === 0) {
      DB.toast('Belum ada catatan audit untuk dicetak.', 'warning');
      return;
    }

    const cfg = getOfficialConfig();
    const paper = getSelectedPaperSize();
    const tglUpper = formatTanggalUpper(new Date());
    const rowsHtml = logs
      .map((lg, idx) => {
        const meta = ACTION_META[lg.aksi] || { label: lg.aksi };
        return `
          <tr>
            <td style="border:1px solid #000;padding:3px 4px;text-align:center;">${idx + 1}</td>
            <td style="border:1px solid #000;padding:3px 4px;text-align:center;white-space:nowrap;">${DB.esc(formatWaktu(lg.timestamp))}</td>
            <td style="border:1px solid #000;padding:3px 4px;text-align:center;">${DB.esc(meta.label)}</td>
            <td style="border:1px solid #000;padding:3px 4px;font-family:monospace;font-size:7.5pt;">${DB.esc(lg.kode_sku || '-')}</td>
            <td style="border:1px solid #000;padding:3px 4px;">${DB.esc(lg.nama_barang || '-')}</td>
            <td style="border:1px solid #000;padding:3px 5px;font-size:8pt;">${DB.esc(lg.ringkasan || '-')}</td>
            <td style="border:1px solid #000;padding:3px 4px;">${DB.esc(lg.actor_name || '-')} (${DB.esc(lg.role || '-')})</td>
          </tr>
        `;
      })
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <style>@page { size: ${paper === 'FOLIO' ? '330mm 215mm' : 'A4 landscape'}; margin: 10mm; }</style>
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
          <div style="font-size:11.5pt;font-weight:bold;text-decoration:underline;">CATATAN AUDIT PERUBAHAN DATA MASTER & KONTROL STOK</div>
          <div style="font-size:8.5pt;font-style:italic;">Per ${DB.esc(tglUpper)} • ${logs.length} catatan ditampilkan</div>
        </div>

        <table style="width:100%;border-collapse:collapse;font-size:8pt;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1.5px solid #000;padding:4px;width:26px;">NO</th>
              <th style="border:1.5px solid #000;padding:4px;width:86px;">WAKTU</th>
              <th style="border:1.5px solid #000;padding:4px;width:96px;">AKSI</th>
              <th style="border:1.5px solid #000;padding:4px;width:118px;">KODE NUSP</th>
              <th style="border:1.5px solid #000;padding:4px;width:140px;text-align:left;">NAMA BARANG</th>
              <th style="border:1.5px solid #000;padding:4px;text-align:left;">DETAIL PERUBAHAN</th>
              <th style="border:1.5px solid #000;padding:4px;width:115px;">PETUGAS</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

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
        </table>
      </div>
    `;

    setTimeout(() => window.print(), 160);
  }

  function openBarcodePrint() {
    closeModal();
    if (window.BarcodeMutasi && typeof window.BarcodeMutasi.openPrintModal === 'function') {
      window.BarcodeMutasi.openPrintModal();
    } else {
      DB.switchPage('barang');
      DB.toast('Klik tombol Cetak Barcode NUSP di Master Barang.', 'info');
    }
  }

  // ==================== INISIALISASI & HOOK ====================

  function patchDB() {
    if (!window.DB) return;

    if (typeof DB.saveData === 'function' && !DB.saveData._auditPatched) {
      const origSave = DB.saveData.bind(DB);
      const wrappedSave = function () {
        try {
          detectAndLogDiffs();
        } catch {
          takeSnapshot();
        }
        return origSave();
      };
      wrappedSave._auditPatched = true;
      DB.saveData = wrappedSave;
    }

    if (typeof DB.refreshAll === 'function' && !DB.refreshAll._auditPatched) {
      const origRefresh = DB.refreshAll.bind(DB);
      const wrappedRefresh = function () {
        const res = origRefresh();
        try {
          takeSnapshot();
          updateWidgetsAndBadges();
          if (!document.getElementById('modal-audit-nusp')?.classList.contains('hidden')) {
            renderModal();
          }
        } catch {
          // Jangan ganggu refresh utama
        }
        return res;
      };
      wrappedRefresh._auditPatched = true;
      DB.refreshAll = wrappedRefresh;
    }
  }

  function boot() {
    takeSnapshot();
    injectUI();
    patchDB();
    updateWidgetsAndBadges();

    document.addEventListener('click', handleCaptureClickEditBarang, true);
    document.addEventListener('submit', handleCaptureSubmitMaster, true);

    const observer = new MutationObserver(() => {
      if (modalObserverTimer) clearTimeout(modalObserverTimer);
      modalObserverTimer = setTimeout(applyStockLockToEditModal, 60);
    });
    observer.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['class', 'style']
    });
  }

  window.KontrolAuditNusp = {
    openModal,
    closeModal,
    setTab,
    setNuspFilter,
    onNuspSearch,
    openPickerForItem,
    onPickerQueryInput,
    onPickerPrefixToggle,
    handleLocalCatalogFile,
    pickCatalogIndex,
    submitManualMapping,
    setAuditFilter,
    requestClearOldLogs,
    toggleControlOption,
    openKartuFromAudit,
    requestTempUnlockStock,
    jumpToMutasiFromLock,
    downloadAuditExcel,
    printAudit,
    openBarcodePrint
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
