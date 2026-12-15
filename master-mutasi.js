(function () {
  function getActiveBarang() {
    return DB.getData().barang.filter((b) => b.is_active !== false);
  }

  function updateKategoriFilterOptions() {
    const select = document.getElementById('filter-kategori-barang');
    if (!select) return;
    const currentVal = select.value;
    const categories = Array.from(
      new Set(getActiveBarang().map((b) => b.kategori).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, 'id'));

    select.innerHTML =
      `<option value="">Semua Kategori</option>` +
      categories
        .map((kat) => `<option value="${DB.esc(kat)}">${DB.esc(kat)}</option>`)
        .join('');

    if (categories.includes(currentVal)) {
      select.value = currentVal;
    }
  }

  function renderBarang() {
    updateKategoriFilterOptions();

    const container = document.getElementById('list-barang');
    if (!container) return;

    const keyword = (document.getElementById('search-barang')?.value || '')
      .trim()
      .toLowerCase();
    const filterKat = document.getElementById('filter-kategori-barang')?.value || '';
    const frozenMap = DB.getFrozenBarangMap();

    const items = getActiveBarang()
      .filter((b) => {
        if (filterKat && b.kategori !== filterKat) return false;
        if (!keyword) return true;
        const haystack = [
          b.kode_sku,
          b.barcode,
          b.nama_barang,
          b.kategori,
          b.lokasi_rak,
          b.satuan
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(keyword);
      })
      .sort((a, b) => a.nama_barang.localeCompare(b.nama_barang, 'id'));

    if (items.length === 0) {
      container.innerHTML = `
        <div class="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
          <p class="text-slate-600 font-medium">Belum ada data barang yang ditampilkan.</p>
          <p class="text-xs text-slate-400 mt-1">Klik "Tambah Barang" di kanan atas atau isi contoh barang di menu Pengaturan & Backup.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = items
      .map((b) => {
        const frozenSesi = frozenMap[b.id];
        const totalNilai = Number(b.stok_saat_ini || 0) * Number(b.harga_satuan || 0);
        const stokBadge =
          Number(b.stok_saat_ini) <= 0
            ? 'bg-red-50 text-red-700 border-red-200'
            : 'bg-emerald-50 text-emerald-700 border-emerald-200';

        return `
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="min-w-0 space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-xs font-semibold">${DB.esc(b.kode_sku)}</span>
                <span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">${DB.esc(b.kategori)}</span>
                ${
                  frozenSesi
                    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
                         <i data-lucide="lock" class="w-3 h-3"></i> Freeze (${DB.esc(frozenSesi.kode_sesi)})
                       </span>`
                    : ''
                }
              </div>
              <h3 class="font-semibold text-slate-900 text-base leading-snug">${DB.esc(b.nama_barang)}</h3>
              <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>Barcode: <strong class="text-slate-700 font-mono">${DB.esc(b.barcode || '-')}</strong></span>
                <span>Rak: <strong class="text-slate-700">${DB.esc(b.lokasi_rak || '-')}</strong></span>
                <span>Harga: <strong class="text-slate-700">${DB.formatRupiah(b.harga_satuan)}/${DB.esc(b.satuan)}</strong></span>
              </div>
            </div>

            <div class="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
              <div class="text-left md:text-right">
                <span class="inline-block px-2.5 py-1 rounded-lg border text-sm font-bold ${stokBadge}">
                  ${Number(b.stok_saat_ini || 0).toLocaleString('id-ID')} ${DB.esc(b.satuan)}
                </span>
                <p class="text-[11px] text-slate-400 mt-1">Nilai: ${DB.formatRupiah(totalNilai)}</p>
              </div>
              <div class="flex items-center gap-1.5">
                <button onclick="MasterApp.openBarangModal('${b.id}')" title="Edit Barang" class="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600">
                  <i data-lucide="pencil" class="w-4 h-4"></i>
                </button>
                <button onclick="MasterApp.deleteBarang('${b.id}')" title="Hapus Barang" class="p-2 rounded-lg border border-slate-200 hover:bg-red-50 text-red-600">
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    if (window.lucide) lucide.createIcons();
  }

  function openBarangModal(id = '') {
    const modal = document.getElementById('modal-barang');
    const title = document.getElementById('modal-barang-title');
    const stokInput = document.getElementById('brg-stok');
    if (!modal) return;

    if (id) {
      const brg = DB.getData().barang.find((b) => b.id === id);
      if (!brg) return;
      title.textContent = 'Edit Master Barang';
      document.getElementById('brg-id').value = brg.id;
      document.getElementById('brg-sku').value = brg.kode_sku || '';
      document.getElementById('brg-barcode').value = brg.barcode || '';
      document.getElementById('brg-nama').value = brg.nama_barang || '';
      document.getElementById('brg-kategori').value = brg.kategori || '';
      document.getElementById('brg-satuan').value = brg.satuan || '';
      document.getElementById('brg-rak').value = brg.lokasi_rak || '';
      document.getElementById('brg-harga').value = brg.harga_satuan ?? 0;
      stokInput.value = brg.stok_saat_ini ?? 0;
      stokInput.disabled = true;
      stokInput.classList.add('bg-slate-100', 'text-slate-500');
      stokInput.title = 'Perubahan stok dilakukan lewat menu Mutasi Stok atau Stock Opname';
    } else {
      title.textContent = 'Tambah Barang Baru';
      document.getElementById('brg-id').value = '';
      document.getElementById('brg-sku').value = '';
      document.getElementById('brg-barcode').value = '';
      document.getElementById('brg-nama').value = '';
      document.getElementById('brg-kategori').value = '';
      document.getElementById('brg-satuan').value = '';
      document.getElementById('brg-rak').value = '';
      document.getElementById('brg-harga').value = '0';
      stokInput.value = '0';
      stokInput.disabled = false;
      stokInput.classList.remove('bg-slate-100', 'text-slate-500');
      stokInput.title = '';
    }

    modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeBarangModal() {
    document.getElementById('modal-barang')?.classList.add('hidden');
  }

  function saveBarang(event) {
    event.preventDefault();
    const data = DB.getData();
    const id = document.getElementById('brg-id').value.trim();
    const kode_sku = document.getElementById('brg-sku').value.trim();
    const barcode = document.getElementById('brg-barcode').value.trim();
    const nama_barang = document.getElementById('brg-nama').value.trim();
    const kategori = document.getElementById('brg-kategori').value.trim();
    const satuan = document.getElementById('brg-satuan').value.trim();
    const lokasi_rak = document.getElementById('brg-rak').value.trim();
    const harga_satuan = Math.max(0, Number(document.getElementById('brg-harga').value || 0));
    const stok_awal = Math.max(0, Math.floor(Number(document.getElementById('brg-stok').value || 0)));

    if (!kode_sku || !nama_barang || !kategori || !satuan) {
      DB.toast('Lengkapi semua kolom wajib (*).', 'error');
      return;
    }

    const activeItems = getActiveBarang();
    const duplicateSku = activeItems.some(
      (b) => b.id !== id && b.kode_sku.toLowerCase() === kode_sku.toLowerCase()
    );
    if (duplicateSku) {
      DB.toast(`Kode SKU "${kode_sku}" sudah digunakan barang lain.`, 'error');
      return;
    }

    if (barcode) {
      const duplicateBarcode = activeItems.some(
        (b) => b.id !== id && (b.barcode || '').toLowerCase() === barcode.toLowerCase()
      );
      if (duplicateBarcode) {
        DB.toast(`Barcode "${barcode}" sudah terdaftar pada barang lain.`, 'error');
        return;
      }
    }

    const now = new Date().toISOString();

    if (id) {
      const target = data.barang.find((b) => b.id === id);
      if (!target) return;
      target.kode_sku = kode_sku;
      target.barcode = barcode;
      target.nama_barang = nama_barang;
      target.kategori = kategori;
      target.satuan = satuan;
      target.lokasi_rak = lokasi_rak;
      target.harga_satuan = harga_satuan;
      target.updated_at = now;
      DB.toast('Data barang berhasil diperbarui.');
    } else {
      const newId = DB.uid('brg');
      data.barang.push({
        id: newId,
        kode_sku,
        barcode,
        nama_barang,
        kategori,
        satuan,
        lokasi_rak,
        harga_satuan,
        stok_saat_ini: stok_awal,
        is_active: true,
        created_at: now,
        updated_at: now
      });

      if (stok_awal > 0) {
        data.transaksi.unshift({
          id: DB.uid('trx'),
          barang_id: newId,
          sesi_opname_id: null,
          jenis_transaksi: 'MASUK',
          jumlah: stok_awal,
          saldo_sebelum: 0,
          saldo_sesudah: stok_awal,
          no_dokumen: 'SALDO-AWAL',
          keterangan: 'Saldo awal pendaftaran master barang',
          actor_name: data.profile.operator,
          tanggal_transaksi: now
        });
      }
      DB.toast('Barang baru berhasil ditambahkan.');
    }

    DB.saveData();
    closeBarangModal();
    DB.refreshAll();
  }

  function deleteBarang(id) {
    const data = DB.getData();
    const brg = data.barang.find((b) => b.id === id);
    if (!brg) return;

    const frozenMap = DB.getFrozenBarangMap();
    if (frozenMap[id]) {
      DB.toast(
        `Tidak dapat dihapus: barang sedang dalam sesi opname aktif (${frozenMap[id].kode_sesi}).`,
        'error'
      );
      return;
    }

    if (
      !confirm(
        `Hapus "${brg.nama_barang}" dari daftar aktif?\n(Riwayat mutasi & opname lama tetap tersimpan di arsip.)`
      )
    ) {
      return;
    }

    brg.is_active = false;
    brg.updated_at = new Date().toISOString();
    DB.saveData();
    DB.refreshAll();
    DB.toast('Barang dinonaktifkan dari daftar aktif.', 'warning');
  }

  // ==================== MUTASI STOK ====================

  function renderMutasi() {
    const select = document.getElementById('mutasi-barang-id');
    const listWrap = document.getElementById('list-mutasi');
    const data = DB.getData();
    const frozenMap = DB.getFrozenBarangMap();

    if (select) {
      const prevVal = select.value;
      const items = getActiveBarang().sort((a, b) =>
        a.nama_barang.localeCompare(b.nama_barang, 'id')
      );

      if (items.length === 0) {
        select.innerHTML = `<option value="">-- Belum ada data barang --</option>`;
      } else {
        select.innerHTML =
          `<option value="">-- Pilih Barang --</option>` +
          items
            .map((b) => {
              const lockTag = frozenMap[b.id] ? ' [FREEZE OPNAME]' : '';
              return `<option value="${b.id}">${DB.esc(b.kode_sku)} — ${DB.esc(b.nama_barang)} (Saldo: ${b.stok_saat_ini} ${DB.esc(b.satuan)})${lockTag}</option>`;
            })
            .join('');
        if (items.some((b) => b.id === prevVal)) {
          select.value = prevVal;
        }
      }
      checkMutasiFreeze();
    }

    if (!listWrap) return;

    if (data.transaksi.length === 0) {
      listWrap.innerHTML = `<p class="text-sm text-slate-400 py-4 text-center">Belum ada transaksi masuk, keluar, atau adjustment.</p>`;
      return;
    }

    listWrap.innerHTML = data.transaksi
      .slice(0, 60)
      .map((t) => {
        const brg = data.barang.find((b) => b.id === t.barang_id);
        const satuan = brg ? brg.satuan : '';
        const badgeStyle =
          t.jenis_transaksi === 'MASUK'
            ? 'bg-emerald-100 text-emerald-800'
            : t.jenis_transaksi === 'KELUAR'
            ? 'bg-red-100 text-red-800'
            : 'bg-blue-100 text-blue-800';
        const qtyText = t.jumlah > 0 ? `+${t.jumlah}` : `${t.jumlah}`;
        const qtyColor =
          t.jumlah > 0 ? 'text-emerald-700' : t.jumlah < 0 ? 'text-red-700' : 'text-slate-600';

        return `
          <div class="p-3 rounded-lg border border-slate-100 hover:bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeStyle}">${DB.esc(t.jenis_transaksi)}</span>
                <span class="font-medium text-sm text-slate-900 truncate">${DB.esc(brg ? brg.nama_barang : 'Barang dihapus')}</span>
                ${t.no_dokumen ? `<span class="text-xs font-mono text-slate-500">(${DB.esc(t.no_dokumen)})</span>` : ''}
              </div>
              <p class="text-xs text-slate-500 mt-1">
                ${DB.formatDate(t.tanggal_transaksi)} • Oleh: ${DB.esc(t.actor_name || '-')}
                ${t.keterangan ? ` • ${DB.esc(t.keterangan)}` : ''}
              </p>
            </div>
            <div class="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0">
              <span class="font-bold text-sm ${qtyColor}">${qtyText} ${DB.esc(satuan)}</span>
              <span class="text-xs text-slate-500">Saldo: ${t.saldo_sebelum} → <strong class="text-slate-800">${t.saldo_sesudah}</strong></span>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function checkMutasiFreeze() {
    const barangId = document.getElementById('mutasi-barang-id')?.value || '';
    const alertBox = document.getElementById('mutasi-freeze-alert');
    const submitBtn = document.querySelector('#form-mutasi button[type="submit"]');
    if (!alertBox) return;

    const frozenSesi = barangId ? DB.getFrozenBarangMap()[barangId] : null;
    if (frozenSesi) {
      alertBox.innerHTML = `<strong>Transaksi Dikunci (Freeze Stock):</strong> Barang ini sedang masuk dalam sesi opname <strong>${DB.esc(frozenSesi.kode_sesi)} — ${DB.esc(frozenSesi.judul_sesi)}</strong> (${DB.esc(frozenSesi.status)}). Selesaikan atau setujui opname terlebih dahulu sebelum mencatat mutasi.`;
      alertBox.classList.remove('hidden');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
      }
    } else {
      alertBox.classList.add('hidden');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      }
    }
  }

  function submitMutasi(event) {
    event.preventDefault();
    const data = DB.getData();
    const barangId = document.getElementById('mutasi-barang-id').value;
    const jenis = document.getElementById('mutasi-jenis').value;
    const jumlah = Math.floor(Number(document.getElementById('mutasi-jumlah').value || 0));
    const no_dokumen = document.getElementById('mutasi-dokumen').value.trim();
    const keterangan = document.getElementById('mutasi-keterangan').value.trim();

    if (!barangId) {
      DB.toast('Pilih barang terlebih dahulu.', 'error');
      return;
    }
    if (jumlah <= 0) {
      DB.toast('Jumlah transaksi harus lebih dari 0.', 'error');
      return;
    }

    const frozenSesi = DB.getFrozenBarangMap()[barangId];
    if (frozenSesi) {
      DB.toast(
        `Ditolak! Barang sedang Freeze dalam sesi ${frozenSesi.kode_sesi}.`,
        'error'
      );
      return;
    }

    const brg = data.barang.find((b) => b.id === barangId);
    if (!brg) {
      DB.toast('Barang tidak ditemukan.', 'error');
      return;
    }

    const saldoSebelum = Number(brg.stok_saat_ini || 0);
    if (jenis === 'KELUAR' && jumlah > saldoSebelum) {
      DB.toast(
        `Stok tidak cukup! Saldo sistem saat ini hanya ${saldoSebelum} ${brg.satuan}.`,
        'error'
      );
      return;
    }

    const delta = jenis === 'MASUK' ? jumlah : -jumlah;
    const saldoSesudah = saldoSebelum + delta;
    const now = new Date().toISOString();

    brg.stok_saat_ini = saldoSesudah;
    brg.updated_at = now;

    const actor =
      data.profile.activeRole === 'SUPERVISOR'
        ? data.profile.supervisor
        : data.profile.operator;

    data.transaksi.unshift({
      id: DB.uid('trx'),
      barang_id: brg.id,
      sesi_opname_id: null,
      jenis_transaksi: jenis,
      jumlah: delta,
      saldo_sebelum: saldoSebelum,
      saldo_sesudah: saldoSesudah,
      no_dokumen,
      keterangan,
      actor_name: actor,
      tanggal_transaksi: now
    });

    DB.saveData();
    document.getElementById('form-mutasi')?.reset();
    DB.refreshAll();
    DB.toast(
      `Mutasi ${jenis} (${brg.nama_barang}) tersimpan. Saldo baru: ${saldoSesudah} ${brg.satuan}.`
    );
  }

  function renderAll() {
    renderBarang();
    renderMutasi();
  }

  window.MasterApp = {
    renderBarang,
    renderMutasi,
    renderAll,
    openBarangModal,
    closeBarangModal,
    saveBarang,
    deleteBarang,
    checkMutasiFreeze,
    submitMutasi
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
  });
})();
