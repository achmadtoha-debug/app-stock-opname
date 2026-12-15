(function () {
  let activeSesiId = null;
  let searchDetailQuery = '';
  let filterDetailStatus = 'SEMUA';
  let html5QrCode = null;
  let scannerMode = null;
  let isHandlingScan = false;

  const KONDISI_LABELS = {
    BAIK: { text: 'Baik', cls: 'bg-emerald-100 text-emerald-800' },
    RUSAK_RINGAN: { text: 'Rusak Ringan', cls: 'bg-amber-100 text-amber-800' },
    RUSAK_BERAT: { text: 'Rusak Berat', cls: 'bg-red-100 text-red-800' },
    KADALUARSA: { text: 'Kadaluarsa', cls: 'bg-purple-100 text-purple-800' }
  };

  const STATUS_BADGES = {
    DRAFT: { text: 'Draft', cls: 'bg-slate-100 text-slate-700' },
    IN_PROGRESS: { text: 'In Progress', cls: 'bg-blue-100 text-blue-800' },
    REVIEW: { text: 'Menunggu Review', cls: 'bg-amber-100 text-amber-800' },
    APPROVED: { text: 'Approved / Adjusted', cls: 'bg-emerald-100 text-emerald-800' },
    CANCELLED: { text: 'Dibatalkan', cls: 'bg-red-100 text-red-700' }
  };

  function getActiveBarang() {
    return DB.getData().barang.filter((b) => b.is_active !== false);
  }

  function generateKodeSesi() {
    const now = new Date();
    const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
    const prefix = `SO-${ym}-`;
    const count = DB.getData().sesi_opname.filter((s) =>
      String(s.kode_sesi || '').startsWith(prefix)
    ).length;
    return `${prefix}${String(count + 1).padStart(3, '0')}`;
  }

  function getDetailsBySesi(sesiId) {
    return DB.getData().detail_opname.filter((d) => d.sesi_opname_id === sesiId);
  }

  function calcSummary(details) {
    let total = details.length;
    let counted = 0;
    let sesuai = 0;
    let surplus = 0;
    let minus = 0;
    let totalNilaiSelisih = 0;

    for (const d of details) {
      if (d.stok_fisik === null || d.stok_fisik === undefined) continue;
      counted++;
      const selisih = Number(d.stok_fisik) - Number(d.stok_sistem);
      const nilai = selisih * Number(d.harga_satuan_snapshot || 0);
      totalNilaiSelisih += nilai;
      if (selisih === 0) sesuai++;
      else if (selisih > 0) surplus++;
      else minus++;
    }

    return { total, counted, sesuai, surplus, minus, totalNilaiSelisih };
  }

  // ==================== MODAL BUAT SESI ====================

  function openSesiModal() {
    const activeItems = getActiveBarang();
    if (activeItems.length === 0) {
      DB.toast('Tambahkan minimal 1 barang di Master Barang sebelum membuat sesi opname.', 'warning');
      return;
    }

    document.getElementById('sesi-judul').value = '';
    document.getElementById('sesi-cakupan').value = 'SEMUA';
    document.getElementById('sesi-freeze').checked = true;

    const categories = Array.from(
      new Set(activeItems.map((b) => b.kategori).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, 'id'));

    document.getElementById('sesi-kategori').innerHTML = categories
      .map((k) => `<option value="${DB.esc(k)}">${DB.esc(k)}</option>`)
      .join('');

    const sortedBarang = [...activeItems].sort((a, b) =>
      a.nama_barang.localeCompare(b.nama_barang, 'id')
    );

    document.getElementById('sesi-barang-checklist').innerHTML = sortedBarang
      .map(
        (b) => `
          <label class="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded cursor-pointer">
            <input type="checkbox" name="sesi-pilih-barang" value="${b.id}" class="rounded text-emerald-600" />
            <span class="truncate">
              <strong class="font-mono text-xs">${DB.esc(b.kode_sku)}</strong> — ${DB.esc(b.nama_barang)}
              <span class="text-xs text-slate-400">(${b.stok_saat_ini} ${DB.esc(b.satuan)})</span>
            </span>
          </label>
        `
      )
      .join('');

    onCakupanChange();
    document.getElementById('modal-sesi')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeSesiModal() {
    document.getElementById('modal-sesi')?.classList.add('hidden');
  }

  function onCakupanChange() {
    const cakupan = document.getElementById('sesi-cakupan')?.value || 'SEMUA';
    document.getElementById('sesi-kategori-wrap')?.classList.toggle('hidden', cakupan !== 'KATEGORI');
    document.getElementById('sesi-barang-wrap')?.classList.toggle('hidden', cakupan !== 'PER_BARANG');
  }

  function createSesi(event) {
    event.preventDefault();
    const data = DB.getData();
    const judul_sesi = document.getElementById('sesi-judul').value.trim();
    const cakupan = document.getElementById('sesi-cakupan').value;
    const is_frozen = document.getElementById('sesi-freeze').checked;
    let target_kategori = null;
    let target_barang_ids = [];

    if (!judul_sesi) {
      DB.toast('Judul sesi opname wajib diisi.', 'error');
      return;
    }

    if (cakupan === 'KATEGORI') {
      target_kategori = document.getElementById('sesi-kategori').value;
      if (!target_kategori) {
        DB.toast('Pilih kategori barang terlebih dahulu.', 'error');
        return;
      }
    } else if (cakupan === 'PER_BARANG') {
      target_barang_ids = Array.from(
        document.querySelectorAll('input[name="sesi-pilih-barang"]:checked')
      ).map((el) => el.value);
      if (target_barang_ids.length === 0) {
        DB.toast('Centang minimal satu barang untuk diopname.', 'error');
        return;
      }
    }

    const newSesi = {
      id: DB.uid('sesi'),
      kode_sesi: generateKodeSesi(),
      judul_sesi,
      cakupan,
      target_kategori,
      target_barang_ids,
      is_frozen,
      status: 'DRAFT',
      catatan_supervisor: '',
      created_by: data.profile.operator,
      approved_by: null,
      started_at: null,
      approved_at: null,
      created_at: new Date().toISOString()
    };

    data.sesi_opname.unshift(newSesi);
    DB.saveData();
    closeSesiModal();
    DB.refreshAll();
    DB.toast(`Draft sesi ${newSesi.kode_sesi} berhasil dibuat.`);
  }

  // ==================== WORKFLOW SESI ====================

  function startSesi(sesiId) {
    const data = DB.getData();
    const sesi = data.sesi_opname.find((s) => s.id === sesiId);
    if (!sesi || sesi.status !== 'DRAFT') return;

    let targets = getActiveBarang();
    if (sesi.cakupan === 'KATEGORI') {
      targets = targets.filter((b) => b.kategori === sesi.target_kategori);
    } else if (sesi.cakupan === 'PER_BARANG') {
      const idSet = new Set(sesi.target_barang_ids || []);
      targets = targets.filter((b) => idSet.has(b.id));
    }

    if (targets.length === 0) {
      DB.toast('Tidak ada barang aktif yang cocok dengan cakupan sesi ini.', 'error');
      return;
    }

    const msgFreeze = sesi.is_frozen
      ? 'Opsi Freeze Stock AKTIF: mutasi masuk/keluar untuk barang terkait akan dikunci hingga opname disetujui.'
      : 'Opsi Freeze Stock NONAKTIF: mutasi tetap diperbolehkan selama opname.';

    if (
      !confirm(
        `Mulai sesi ${sesi.kode_sesi} untuk ${targets.length} jenis barang?\n\n${msgFreeze}`
      )
    ) {
      return;
    }

    // Snapshot saldo sistem & harga satuan detik ini
    for (const b of targets) {
      data.detail_opname.push({
        id: DB.uid('det'),
        sesi_opname_id: sesi.id,
        barang_id: b.id,
        kode_sku_snapshot: b.kode_sku,
        barcode_snapshot: b.barcode || '',
        nama_barang_snapshot: b.nama_barang,
        satuan_snapshot: b.satuan,
        lokasi_rak_snapshot: b.lokasi_rak || '',
        stok_sistem: Number(b.stok_saat_ini || 0),
        stok_fisik: null,
        harga_satuan_snapshot: Number(b.harga_satuan || 0),
        kondisi: 'BAIK',
        keterangan_selisih: '',
        counted_at: null
      });
    }

    sesi.status = 'IN_PROGRESS';
    sesi.started_at = new Date().toISOString();
    DB.saveData();
    openDetail(sesi.id);
    DB.refreshAll();
    DB.toast(`Sesi ${sesi.kode_sesi} dimulai! Silakan lakukan hitung fisik atau scan barcode.`);
  }

  function cancelSesi(sesiId) {
    const data = DB.getData();
    const sesi = data.sesi_opname.find((s) => s.id === sesiId);
    if (!sesi || (sesi.status !== 'DRAFT' && sesi.status !== 'IN_PROGRESS')) return;

    if (!confirm(`Batalkan sesi opname ${sesi.kode_sesi}? Kunci Freeze (jika ada) akan dilepas.`)) {
      return;
    }

    sesi.status = 'CANCELLED';
    DB.saveData();
    DB.refreshAll();
    DB.toast(`Sesi ${sesi.kode_sesi} dibatalkan.`, 'warning');
  }

  function submitForReview(sesiId) {
    const data = DB.getData();
    const sesi = data.sesi_opname.find((s) => s.id === sesiId);
    if (!sesi || sesi.status !== 'IN_PROGRESS') return;

    const details = getDetailsBySesi(sesiId);
    const uncounted = details.filter(
      (d) => d.stok_fisik === null || d.stok_fisik === undefined
    );
    if (uncounted.length > 0) {
      DB.toast(
        `Masih ada ${uncounted.length} barang yang belum diinput stok fisiknya.`,
        'warning'
      );
      return;
    }

    if (
      !confirm(
        'Ajukan hasil hitung fisik ke Supervisor untuk direview?\nInput fisik akan dikunci sementara selama proses review.'
      )
    ) {
      return;
    }

    sesi.status = 'REVIEW';
    DB.saveData();
    DB.refreshAll();
    DB.toast('Sesi berhasil diajukan ke tahap Review Supervisor.');
  }

  function rejectToInProgress(sesiId) {
    const data = DB.getData();
    if (data.profile.activeRole !== 'SUPERVISOR') {
      DB.toast('Hanya peran SUPERVISOR yang dapat menolak/meminta revisi.', 'error');
      return;
    }
    const sesi = data.sesi_opname.find((s) => s.id === sesiId);
    if (!sesi || sesi.status !== 'REVIEW') return;

    const catatan = (document.getElementById('sup-catatan-input')?.value || '').trim();
    if (!catatan) {
      DB.toast('Isi catatan supervisor agar operator tahu bagian yang perlu dicek ulang.', 'warning');
      return;
    }

    sesi.catatan_supervisor = catatan;
    sesi.status = 'IN_PROGRESS';
    DB.saveData();
    DB.refreshAll();
    DB.toast('Sesi dikembalikan ke Operator (In Progress) untuk hitung ulang.', 'info');
  }

  function approveSesi(sesiId) {
    const data = DB.getData();
    if (data.profile.activeRole !== 'SUPERVISOR') {
      DB.toast('Ganti peran aktif menjadi SUPERVISOR terlebih dahulu untuk menyetujui.', 'error');
      return;
    }
    const sesi = data.sesi_opname.find((s) => s.id === sesiId);
    if (!sesi || sesi.status !== 'REVIEW') return;

    const details = getDetailsBySesi(sesiId);
    const summary = calcSummary(details);
    const adjustedCount = summary.surplus + summary.minus;

    if (
      !confirm(
        `Setujui sesi ${sesi.kode_sesi}?\n\n` +
          `• ${adjustedCount} barang memiliki selisih dan stok sistemnya akan otomatis disesuaikan (Stock Adjustment).\n` +
          `• Kunci Freeze Stock akan otomatis dilepas.\n` +
          `• Sesi menjadi arsip permanen dan siap dicetak.`
      )
    ) {
      return;
    }

    const catatan = (document.getElementById('sup-catatan-input')?.value || '').trim();
    const now = new Date().toISOString();

    // Eksekusi Stock Adjustment Otomatis
    for (const d of details) {
      const brg = data.barang.find((b) => b.id === d.barang_id);
      if (!brg) continue;

      const fisik = Number(d.stok_fisik);
      const saldoSebelum = Number(brg.stok_saat_ini || 0);
      const delta = fisik - saldoSebelum;

      if (delta !== 0) {
        brg.stok_saat_ini = fisik;
        brg.updated_at = now;

        data.transaksi.unshift({
          id: DB.uid('trx'),
          barang_id: brg.id,
          sesi_opname_id: sesi.id,
          jenis_transaksi: 'ADJUSTMENT',
          jumlah: delta,
          saldo_sebelum: saldoSebelum,
          saldo_sesudah: fisik,
          no_dokumen: sesi.kode_sesi,
          keterangan: `Stock Adjustment (${sesi.judul_sesi})${
            d.keterangan_selisih ? ' — ' + d.keterangan_selisih : ''
          }`,
          actor_name: data.profile.supervisor,
          tanggal_transaksi: now
        });
      }
    }

    sesi.status = 'APPROVED';
    sesi.approved_by = data.profile.supervisor;
    sesi.approved_at = now;
    sesi.catatan_supervisor = catatan || 'Disetujui dan disesuaikan.';
    DB.saveData();
    DB.refreshAll();
    DB.toast(`Sesi ${sesi.kode_sesi} DISETUJUI! Stok sistem telah disesuaikan otomatis.`);
  }

  // ==================== HITUNG FISIK ====================

  function openHitungModal(detailId) {
    const data = DB.getData();
    const detail = data.detail_opname.find((d) => d.id === detailId);
    if (!detail) return;
    const sesi = data.sesi_opname.find((s) => s.id === detail.sesi_opname_id);
    if (!sesi || sesi.status !== 'IN_PROGRESS') {
      DB.toast('Input stok fisik hanya bisa dilakukan saat status sesi IN PROGRESS.', 'warning');
      return;
    }

    document.getElementById('hit-detail-id').value = detail.id;
    document.getElementById('hit-nama-barang').textContent = detail.nama_barang_snapshot;
    document.getElementById('hit-info-barang').textContent =
      `SKU: ${detail.kode_sku_snapshot} • Barcode: ${detail.barcode_snapshot || '-'} • Rak: ${detail.lokasi_rak_snapshot || '-'}`;
    document.getElementById('hit-stok-sistem').textContent =
      `${detail.stok_sistem} ${detail.satuan_snapshot}`;

    const fisikInput = document.getElementById('hit-stok-fisik');
    fisikInput.value =
      detail.stok_fisik !== null && detail.stok_fisik !== undefined
        ? detail.stok_fisik
        : detail.stok_sistem;

    document.getElementById('hit-kondisi').value = detail.kondisi || 'BAIK';
    document.getElementById('hit-keterangan').value = detail.keterangan_selisih || '';

    document.getElementById('modal-hitung')?.classList.remove('hidden');
    setTimeout(() => {
      fisikInput.focus();
      fisikInput.select();
    }, 50);
  }

  function closeHitungModal() {
    document.getElementById('modal-hitung')?.classList.add('hidden');
  }

  function saveHitung(event) {
    event.preventDefault();
    const data = DB.getData();
    const detailId = document.getElementById('hit-detail-id').value;
    const detail = data.detail_opname.find((d) => d.id === detailId);
    if (!detail) return;

    const stokFisik = Math.max(
      0,
      Math.floor(Number(document.getElementById('hit-stok-fisik').value))
    );
    const kondisi = document.getElementById('hit-kondisi').value;
    const keterangan = document.getElementById('hit-keterangan').value.trim();

    if (Number.isNaN(stokFisik)) {
      DB.toast('Masukkan angka stok fisik yang valid.', 'error');
      return;
    }

    detail.stok_fisik = stokFisik;
    detail.kondisi = kondisi;
    detail.keterangan_selisih = keterangan;
    detail.counted_at = new Date().toISOString();

    DB.saveData();
    closeHitungModal();
    renderDetail();
    DB.renderDashboard();

    const selisih = stokFisik - Number(detail.stok_sistem);
    const infoSelisih =
      selisih === 0 ? 'Sesuai' : selisih > 0 ? `Surplus +${selisih}` : `Minus ${selisih}`;
    DB.toast(`Tersimpan: ${detail.nama_barang_snapshot} (${infoSelisih}).`);
  }

  // ==================== KAMERA SCANNER BARCODE / QR ====================

  function openScanner(mode = 'opname') {
    if (typeof Html5Qrcode === 'undefined') {
      DB.toast('Library scanner belum termuat. Pastikan koneksi internet aktif.', 'error');
      return;
    }

    scannerMode = mode;
    isHandlingScan = false;
    const modal = document.getElementById('modal-scanner');
    const readerEl = document.getElementById('qr-reader');
    if (!modal || !readerEl) return;

    readerEl.innerHTML = '';
    modal.classList.remove('hidden');

    html5QrCode = new Html5Qrcode('qr-reader');
    const config = { fps: 10, qrbox: { width: 240, height: 150 } };

    html5QrCode
      .start({ facingMode: 'environment' }, config, onScanSuccess, () => {})
      .catch(() => {
        // Fallback ke kamera depan / webcam laptop jika kamera belakang tidak tersedia
        html5QrCode
          .start({ facingMode: 'user' }, config, onScanSuccess, () => {})
          .catch(() => {
            readerEl.innerHTML = `
              <div class="p-6 text-center text-white text-sm space-y-2">
                <p class="font-semibold text-amber-300">Kamera tidak dapat diakses.</p>
                <p class="text-xs text-slate-300">Pastikan Anda mengizinkan akses kamera di browser HP/Laptop dan membuka web lewat alamat HTTPS.</p>
              </div>
            `;
          });
      });
  }

  async function closeScanner() {
    const modal = document.getElementById('modal-scanner');
    if (html5QrCode) {
      try {
        if (html5QrCode.isScanning) {
          await html5QrCode.stop();
        }
        html5QrCode.clear();
      } catch {
        // Abaikan error penutupan kamera
      }
      html5QrCode = null;
    }
    modal?.classList.add('hidden');
  }

  async function onScanSuccess(decodedText) {
    if (isHandlingScan) return;
    isHandlingScan = true;

    const code = String(decodedText || '').trim();
    await closeScanner();

    if (scannerMode === 'master') {
      const input = document.getElementById('brg-barcode');
      if (input) input.value = code;
      DB.toast(`Barcode terpindai: ${code}`);
      return;
    }

    if (scannerMode === 'opname' && activeSesiId) {
      const details = getDetailsBySesi(activeSesiId);
      const data = DB.getData();
      const found = details.find((d) => {
        const brg = data.barang.find((b) => b.id === d.barang_id);
        const candidates = [
          d.barcode_snapshot,
          d.kode_sku_snapshot,
          brg?.barcode,
          brg?.kode_sku
        ]
          .filter(Boolean)
          .map((v) => String(v).trim().toLowerCase());
        return candidates.includes(code.toLowerCase());
      });

      if (found) {
        DB.toast(`Ditemukan: ${found.nama_barang_snapshot}`, 'info');
        openHitungModal(found.id);
      } else {
        DB.toast(`Kode "${code}" tidak terdaftar di sesi opname ini.`, 'warning');
      }
    }
  }

  // ==================== CETAK BERITA ACARA & EKSPOR CSV ====================

  function printBeritaAcara(sesiId) {
    const data = DB.getData();
    const sesi = data.sesi_opname.find((s) => s.id === sesiId);
    if (!sesi) return;

    const details = getDetailsBySesi(sesiId);
    const summary = calcSummary(details);
    const tglCetak = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

    const rowsHtml = details
      .map((d, idx) => {
        const fisik = d.stok_fisik === null || d.stok_fisik === undefined ? '-' : d.stok_fisik;
        const selisih =
          fisik === '-' ? '-' : Number(d.stok_fisik) - Number(d.stok_sistem);
        const nilaiSelisih =
          selisih === '-' ? '-' : DB.formatRupiah(selisih * Number(d.harga_satuan_snapshot || 0));
        const kond = KONDISI_LABELS[d.kondisi]?.text || d.kondisi;
        return `
          <tr>
            <td style="border:1px solid #334155;padding:6px;text-align:center;">${idx + 1}</td>
            <td style="border:1px solid #334155;padding:6px;">${DB.esc(d.kode_sku_snapshot)}</td>
            <td style="border:1px solid #334155;padding:6px;">${DB.esc(d.nama_barang_snapshot)}</td>
            <td style="border:1px solid #334155;padding:6px;text-align:center;">${DB.esc(d.satuan_snapshot)}</td>
            <td style="border:1px solid #334155;padding:6px;text-align:right;">${d.stok_sistem}</td>
            <td style="border:1px solid #334155;padding:6px;text-align:right;">${fisik}</td>
            <td style="border:1px solid #334155;padding:6px;text-align:right;">${selisih > 0 ? '+' + selisih : selisih}</td>
            <td style="border:1px solid #334155;padding:6px;text-align:right;">${nilaiSelisih}</td>
            <td style="border:1px solid #334155;padding:6px;">${DB.esc(kond)}</td>
            <td style="border:1px solid #334155;padding:6px;">${DB.esc(d.keterangan_selisih || '-')}</td>
          </tr>
        `;
      })
      .join('');

    const printArea = document.getElementById('opname-print-area');
    printArea.innerHTML = `
      <div style="font-family:Arial,sans-serif;font-size:12px;line-height:1.5;">
        <div style="text-align:center;border-bottom:2px solid #000;padding-bottom:10px;margin-bottom:14px;">
          <h2 style="margin:0;font-size:16px;text-transform:uppercase;">${DB.esc(data.profile.instansi)}</h2>
          <h3 style="margin:4px 0 0;font-size:14px;text-transform:uppercase;">BERITA ACARA STOCK OPNAME PERSEDIAAN BARANG</h3>
          <p style="margin:2px 0 0;font-size:11px;">Nomor Sesi: ${DB.esc(sesi.kode_sesi)} • Status: ${DB.esc(sesi.status)}</p>
        </div>

        <table style="width:100%;margin-bottom:12px;font-size:12px;">
          <tr><td style="width:160px;">Judul Sesi</td><td>: <strong>${DB.esc(sesi.judul_sesi)}</strong></td></tr>
          <tr><td>Tanggal Mulai</td><td>: ${DB.formatDate(sesi.started_at)}</td></tr>
          <tr><td>Tanggal Disetujui</td><td>: ${DB.formatDate(sesi.approved_at)}</td></tr>
          <tr><td>Ringkasan Hasil</td><td>: Total ${summary.total} item (${summary.sesuai} Sesuai, ${summary.surplus} Surplus, ${summary.minus} Minus) • Total Nilai Selisih: <strong>${DB.formatRupiah(summary.totalNilaiSelisih)}</strong></td></tr>
        </table>

        <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:20px;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="border:1px solid #334155;padding:6px;">No</th>
              <th style="border:1px solid #334155;padding:6px;">Kode SKU</th>
              <th style="border:1px solid #334155;padding:6px;">Nama Barang</th>
              <th style="border:1px solid #334155;padding:6px;">Satuan</th>
              <th style="border:1px solid #334155;padding:6px;">Sistem</th>
              <th style="border:1px solid #334155;padding:6px;">Fisik</th>
              <th style="border:1px solid #334155;padding:6px;">Selisih</th>
              <th style="border:1px solid #334155;padding:6px;">Nilai Selisih</th>
              <th style="border:1px solid #334155;padding:6px;">Kondisi</th>
              <th style="border:1px solid #334155;padding:6px;">Keterangan</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>

        ${sesi.catatan_supervisor ? `<p style="margin-bottom:18px;"><strong>Catatan Supervisor:</strong> ${DB.esc(sesi.catatan_supervisor)}</p>` : ''}

        <table style="width:100%;margin-top:28px;text-align:center;">
          <tr>
            <td style="width:50%;">
              <p style="margin:0;">Mengetahui / Menyetujui,</p>
              <p style="margin:2px 0 60px;">Supervisor / Pejabat Penyetuju</p>
              <p style="margin:0;font-weight:bold;text-decoration:underline;">${DB.esc(sesi.approved_by || data.profile.supervisor)}</p>
            </td>
            <td style="width:50%;">
              <p style="margin:0;">${tglCetak}</p>
              <p style="margin:2px 0 60px;">Pembantu Pengurus Barang</p>
              <p style="margin:0;font-weight:bold;text-decoration:underline;">${DB.esc(sesi.created_by || data.profile.operator)}</p>
            </td>
          </tr>
        </table>
      </div>
    `;

    window.print();
  }

  function exportOpnameCSV(sesiId) {
    const data = DB.getData();
    const sesi = data.sesi_opname.find((s) => s.id === sesiId);
    if (!sesi) return;
    const details = getDetailsBySesi(sesiId);
    if (details.length === 0) return;

    const headers = [
      'Kode SKU',
      'Barcode',
      'Nama Barang',
      'Satuan',
      'Lokasi Rak',
      'Harga Satuan',
      'Stok Sistem',
      'Stok Fisik',
      'Selisih',
      'Nilai Selisih',
      'Kondisi',
      'Keterangan'
    ];
    const csvEscape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [headers.join(',')];

    for (const d of details) {
      const hasFisik = d.stok_fisik !== null && d.stok_fisik !== undefined;
      const selisih = hasFisik ? Number(d.stok_fisik) - Number(d.stok_sistem) : '';
      const nilai = hasFisik ? selisih * Number(d.harga_satuan_snapshot || 0) : '';
      lines.push(
        [
          d.kode_sku_snapshot,
          d.barcode_snapshot,
          d.nama_barang_snapshot,
          d.satuan_snapshot,
          d.lokasi_rak_snapshot,
          d.harga_satuan_snapshot,
          d.stok_sistem,
          hasFisik ? d.stok_fisik : '',
          selisih,
          nilai,
          KONDISI_LABELS[d.kondisi]?.text || d.kondisi,
          d.keterangan_selisih || ''
        ]
          .map(csvEscape)
          .join(',')
      );
    }

    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hasil-opname-${sesi.kode_sesi}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    DB.toast(`File CSV ${sesi.kode_sesi} berhasil diunduh.`);
  }

  // ==================== RENDER HALAMAN OPNAME ====================

  function openDetail(sesiId) {
    activeSesiId = sesiId;
    searchDetailQuery = '';
    filterDetailStatus = 'SEMUA';
    document.getElementById('opname-list-view')?.classList.add('hidden');
    document.getElementById('opname-detail-view')?.classList.remove('hidden');
    renderDetail();
  }

  function closeDetail() {
    activeSesiId = null;
    document.getElementById('opname-detail-view')?.classList.add('hidden');
    document.getElementById('opname-list-view')?.classList.remove('hidden');
    renderSesiList();
  }

  function renderSesiList() {
    const container = document.getElementById('list-sesi-opname');
    if (!container) return;

    const sessions = DB.getData().sesi_opname;
    if (sessions.length === 0) {
      container.innerHTML = `
        <div class="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
          <p class="text-slate-600 font-medium">Belum ada jadwal atau sesi Stock Opname.</p>
          <p class="text-xs text-slate-400 mt-1">Klik "Buat Sesi Opname" di kanan atas untuk memulai pemeriksaan persediaan.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = sessions
      .map((s) => {
        const badge = STATUS_BADGES[s.status] || STATUS_BADGES.DRAFT;
        const details = getDetailsBySesi(s.id);
        const sum = calcSummary(details);
        const cakupanText =
          s.cakupan === 'SEMUA'
            ? 'Seluruh Barang'
            : s.cakupan === 'KATEGORI'
            ? `Kategori: ${s.target_kategori}`
            : `Pilihan (${(s.target_barang_ids || []).length} barang)`;

        return `
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${DB.esc(s.kode_sesi)}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${badge.cls}">${badge.text}</span>
                ${
                  s.is_frozen
                    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                         <i data-lucide="lock" class="w-3 h-3"></i> Freeze Stock
                       </span>`
                    : ''
                }
              </div>
              <h3 class="font-semibold text-slate-900 text-base">${DB.esc(s.judul_sesi)}</h3>
              <p class="text-xs text-slate-500">
                Cakupan: <strong>${DB.esc(cakupanText)}</strong> • Dibuat: ${DB.formatDate(s.created_at)}
                ${
                  s.status !== 'DRAFT'
                    ? ` • Progres: <strong>${sum.counted}/${sum.total}</strong> item`
                    : ''
                }
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              ${
                s.status === 'DRAFT'
                  ? `
                    <button onclick="OpnameApp.startSesi('${s.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg">
                      <i data-lucide="play" class="w-3.5 h-3.5"></i> Mulai Opname
                    </button>
                    <button onclick="OpnameApp.cancelSesi('${s.id}')" class="px-3 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-medium rounded-lg">
                      Batalkan
                    </button>
                  `
                  : `
                    <button onclick="OpnameApp.openDetail('${s.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg">
                      <i data-lucide="folder-open" class="w-3.5 h-3.5"></i> Buka Detail
                    </button>
                  `
              }
            </div>
          </div>
        `;
      })
      .join('');

    if (window.lucide) lucide.createIcons();
  }

  function renderDetail() {
    if (!activeSesiId) return;
    const data = DB.getData();
    const sesi = data.sesi_opname.find((s) => s.id === activeSesiId);
    if (!sesi) {
      closeDetail();
      return;
    }

    const details = getDetailsBySesi(sesi.id);
    const sum = calcSummary(details);
    const badge = STATUS_BADGES[sesi.status] || STATUS_BADGES.DRAFT;
    const isSup = data.profile.activeRole === 'SUPERVISOR';

    // 1. Header Sesi & Aksi Workflow
    const headerEl = document.getElementById('opname-detail-header');
    let workflowPanel = '';

    if (sesi.status === 'IN_PROGRESS') {
      workflowPanel = `
        <div class="flex flex-wrap gap-2 mt-4 pt-3 border-t border-slate-100">
          <button onclick="OpnameApp.submitForReview('${sesi.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-semibold rounded-lg">
            <i data-lucide="send" class="w-4 h-4"></i> Ajukan Review Supervisor
          </button>
          <button onclick="OpnameApp.cancelSesi('${sesi.id}')" class="px-3.5 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-sm rounded-lg">
            Batalkan Sesi
          </button>
        </div>
      `;
    } else if (sesi.status === 'REVIEW') {
      workflowPanel = isSup
        ? `
          <div class="mt-4 pt-4 border-t border-slate-200 bg-amber-50/70 p-3.5 rounded-lg space-y-3">
            <p class="text-sm font-semibold text-amber-900">Panel Persetujuan Supervisor</p>
            <textarea id="sup-catatan-input" rows="2" placeholder="Catatan persetujuan atau instruksi hitung ulang..." class="w-full px-3 py-2 border border-amber-300 rounded-lg text-sm bg-white">${DB.esc(sesi.catatan_supervisor || '')}</textarea>
            <div class="flex flex-wrap gap-2">
              <button onclick="OpnameApp.approveSesi('${sesi.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i> Setujui & Sesuaikan Stok Otomatis
              </button>
              <button onclick="OpnameApp.rejectToInProgress('${sesi.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-red-300 text-red-700 hover:bg-red-50 text-sm font-medium rounded-lg">
                <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Kembalikan untuk Hitung Ulang
              </button>
            </div>
          </div>
        `
        : `
          <div class="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span><strong>Menunggu Persetujuan Supervisor.</strong> Input fisik dikunci. Untuk menyetujui dari perangkat ini, ganti peran aktif ke <strong>Supervisor</strong>.</span>
            <button onclick="DB.toggleRole()" class="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold rounded-lg shrink-0">
              Ganti ke Supervisor
            </button>
          </div>
        `;
    } else if (sesi.status === 'APPROVED') {
      workflowPanel = `
        <div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
            Disetujui oleh <strong>${DB.esc(sesi.approved_by || '-')}</strong> pada ${DB.formatDate(sesi.approved_at)}.
            ${sesi.catatan_supervisor ? `<br/>Catatan: ${DB.esc(sesi.catatan_supervisor)}` : ''}
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="OpnameApp.exportOpnameCSV('${sesi.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg">
              <i data-lucide="download" class="w-4 h-4"></i> Excel/CSV
            </button>
            <button onclick="OpnameApp.printBeritaAcara('${sesi.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg">
              <i data-lucide="printer" class="w-4 h-4"></i> Cetak Berita Acara
            </button>
          </div>
        </div>
      `;
    }

    headerEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${DB.esc(sesi.kode_sesi)}</span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${badge.cls}">${badge.text}</span>
          ${sesi.is_frozen && (sesi.status === 'IN_PROGRESS' || sesi.status === 'REVIEW')
            ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold"><i data-lucide="lock" class="w-3 h-3"></i> Freeze Aktif</span>`
            : ''}
        </div>
        ${sesi.status !== 'APPROVED' ? `
          <button onclick="OpnameApp.printBeritaAcara('${sesi.id}')" class="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 px-2.5 py-1.5 rounded-lg">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak Draft BASO
          </button>
        ` : ''}
      </div>
      <h2 class="text-lg md:text-xl font-bold text-slate-900 mt-2">${DB.esc(sesi.judul_sesi)}</h2>
      <p class="text-xs text-slate-500 mt-0.5">Mulai: ${DB.formatDate(sesi.started_at)} • Operator: ${DB.esc(sesi.created_by || '-')}</p>
      ${
        sesi.status === 'IN_PROGRESS' && sesi.catatan_supervisor
          ? `<div class="mt-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"><strong>Catatan Revisi Supervisor:</strong> ${DB.esc(sesi.catatan_supervisor)}</div>`
          : ''
      }
      ${workflowPanel}
    `;

    // 2. Kartu Ringkasan Rekonsiliasi
    const nilaiColor =
      sum.totalNilaiSelisih > 0
        ? 'text-blue-700'
        : sum.totalNilaiSelisih < 0
        ? 'text-red-700'
        : 'text-emerald-700';

    document.getElementById('opname-summary-cards').innerHTML = `
      <div class="bg-white p-3 rounded-xl border border-slate-200">
        <p class="text-[11px] text-slate-500">Progres Hitung</p>
        <p class="text-lg font-bold text-slate-900">${sum.counted} / ${sum.total}</p>
      </div>
      <div class="bg-white p-3 rounded-xl border border-slate-200">
        <p class="text-[11px] text-slate-500">Sesuai</p>
        <p class="text-lg font-bold text-emerald-700">${sum.sesuai}</p>
      </div>
      <div class="bg-white p-3 rounded-xl border border-slate-200">
        <p class="text-[11px] text-slate-500">Surplus (+)</p>
        <p class="text-lg font-bold text-blue-700">${sum.surplus}</p>
      </div>
      <div class="bg-white p-3 rounded-xl border border-slate-200">
        <p class="text-[11px] text-slate-500">Minus (-)</p>
        <p class="text-lg font-bold text-red-700">${sum.minus}</p>
      </div>
      <div class="bg-white p-3 rounded-xl border border-slate-200 col-span-2 lg:col-span-1">
        <p class="text-[11px] text-slate-500">Nilai Selisih</p>
        <p class="text-base font-bold ${nilaiColor}">${DB.formatRupiah(sum.totalNilaiSelisih)}</p>
      </div>
    `;

    // 3. Toolbar Pencarian & Scanner Kamera
    const toolbarEl = document.getElementById('opname-toolbar');
    toolbarEl.innerHTML = `
      <input
        type="text"
        value="${DB.esc(searchDetailQuery)}"
        oninput="OpnameApp.setSearch(this.value)"
        placeholder="Cari nama barang, SKU, barcode, atau rak..."
        class="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
      />
      <select onchange="OpnameApp.setFilter(this.value)" class="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white">
        <option value="SEMUA" ${filterDetailStatus === 'SEMUA' ? 'selected' : ''}>Semua Item (${sum.total})</option>
        <option value="BELUM" ${filterDetailStatus === 'BELUM' ? 'selected' : ''}>Belum Dihitung (${sum.total - sum.counted})</option>
        <option value="SUDAH" ${filterDetailStatus === 'SUDAH' ? 'selected' : ''}>Sudah Dihitung (${sum.counted})</option>
        <option value="SELISIH" ${filterDetailStatus === 'SELISIH' ? 'selected' : ''}>Ada Selisih (${sum.surplus + sum.minus})</option>
      </select>
      ${
        sesi.status === 'IN_PROGRESS'
          ? `<button onclick="OpnameApp.openScanner('opname')" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg shrink-0">
               <i data-lucide="scan-barcode" class="w-4 h-4"></i> Scan Barcode
             </button>`
          : ''
      }
    `;

    // 4. Daftar Barang dalam Sesi
    const q = searchDetailQuery.trim().toLowerCase();
    const filtered = details.filter((d) => {
      const hasFisik = d.stok_fisik !== null && d.stok_fisik !== undefined;
      const selisih = hasFisik ? Number(d.stok_fisik) - Number(d.stok_sistem) : 0;

      if (filterDetailStatus === 'BELUM' && hasFisik) return false;
      if (filterDetailStatus === 'SUDAH' && !hasFisik) return false;
      if (filterDetailStatus === 'SELISIH' && (!hasFisik || selisih === 0)) return false;

      if (!q) return true;
      const hay = [
        d.kode_sku_snapshot,
        d.barcode_snapshot,
        d.nama_barang_snapshot,
        d.lokasi_rak_snapshot
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    const listEl = document.getElementById('opname-detail-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="bg-white p-6 rounded-xl border border-slate-200 text-center text-sm text-slate-500">Tidak ada barang yang sesuai filter pencarian.</div>`;
    } else {
      listEl.innerHTML = filtered
        .map((d) => {
          const hasFisik = d.stok_fisik !== null && d.stok_fisik !== undefined;
          const selisih = hasFisik ? Number(d.stok_fisik) - Number(d.stok_sistem) : null;
          const nilaiSelisih = hasFisik ? selisih * Number(d.harga_satuan_snapshot || 0) : 0;
          const kond = KONDISI_LABELS[d.kondisi] || KONDISI_LABELS.BAIK;

          let selisihBadge = `<span class="px-2 py-0.5 rounded-full text-xs bg-slate-100 text-slate-600">Belum dihitung</span>`;
          if (hasFisik) {
            if (selisih === 0) {
              selisihBadge = `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">Sesuai (0)</span>`;
            } else if (selisih > 0) {
              selisihBadge = `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">Surplus +${selisih} (${DB.formatRupiah(nilaiSelisih)})</span>`;
            } else {
              selisihBadge = `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800">Minus ${selisih} (${DB.formatRupiah(nilaiSelisih)})</span>`;
            }
          }

          return `
            <div class="bg-white rounded-xl border ${hasFisik ? 'border-slate-200' : 'border-amber-200'} shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div class="min-w-0 space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${DB.esc(d.kode_sku_snapshot)}</span>
                  ${selisihBadge}
                  ${hasFisik ? `<span class="px-2 py-0.5 rounded-full text-xs font-medium ${kond.cls}">${kond.text}</span>` : ''}
                </div>
                <h4 class="font-semibold text-slate-900">${DB.esc(d.nama_barang_snapshot)}</h4>
                <p class="text-xs text-slate-500">
                  Barcode: <span class="font-mono">${DB.esc(d.barcode_snapshot || '-')}</span> • Rak: ${DB.esc(d.lokasi_rak_snapshot || '-')} • Harga: ${DB.formatRupiah(d.harga_satuan_snapshot)}
                </p>
                ${
                  d.keterangan_selisih
                    ? `<p class="text-xs text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded border border-slate-100 mt-1">Catatan: ${DB.esc(d.keterangan_selisih)}</p>`
                    : ''
                }
              </div>

              <div class="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
                <div class="flex items-center gap-4 text-center">
                  <div>
                    <p class="text-[11px] text-slate-400">Sistem</p>
                    <p class="font-bold text-slate-700">${d.stok_sistem}</p>
                  </div>
                  <div>
                    <p class="text-[11px] text-slate-400">Fisik</p>
                    <p class="font-bold ${hasFisik ? 'text-slate-900' : 'text-amber-600'}">${hasFisik ? d.stok_fisik : '-'}</p>
                  </div>
                </div>
                ${
                  sesi.status === 'IN_PROGRESS'
                    ? `<button onclick="OpnameApp.openHitungModal('${d.id}')" class="px-3.5 py-2 ${hasFisik ? 'bg-slate-100 hover:bg-slate-200 text-slate-800' : 'bg-slate-900 hover:bg-slate-800 text-white'} text-xs font-semibold rounded-lg">
                         ${hasFisik ? 'Ubah Hitung' : 'Input Fisik'}
                       </button>`
                    : ''
                }
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (window.lucide) lucide.createIcons();
  }

  function setSearch(val) {
    searchDetailQuery = val;
    renderDetail();
  }

  function setFilter(val) {
    filterDetailStatus = val;
    renderDetail();
  }

  function renderAll() {
    if (activeSesiId) {
      renderDetail();
    } else {
      renderSesiList();
    }
  }

  window.OpnameApp = {
    openSesiModal,
    closeSesiModal,
    onCakupanChange,
    createSesi,
    startSesi,
    cancelSesi,
    submitForReview,
    rejectToInProgress,
    approveSesi,
    openDetail,
    closeDetail,
    openHitungModal,
    closeHitungModal,
    saveHitung,
    openScanner,
    closeScanner,
    printBeritaAcara,
    exportOpnameCSV,
    setSearch,
    setFilter,
    renderAll
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderSesiList();
  });
})();
