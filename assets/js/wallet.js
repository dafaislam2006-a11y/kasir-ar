// RupiahPintar AR v9 — Wallet (localStorage)

const Wallet = {
  KEY_SALDO: 'rp_saldo',
  KEY_TRANSAKSI_HARI: 'rp_transaksi_hari',
  KEY_TANGGAL: 'rp_tanggal',

  getSaldo() {
    const stored = localStorage.getItem(this.KEY_SALDO);
    return stored !== null ? parseInt(stored) : CARD_DATA.saldoAwal;
  },

  setSaldo(val) {
    localStorage.setItem(this.KEY_SALDO, val);
  },

  getTanggalHariIni() {
    return new Date().toISOString().slice(0, 10);
  },

  getTransaksiHariIni() {
    const tanggal = localStorage.getItem(this.KEY_TANGGAL);
    if (tanggal !== this.getTanggalHariIni()) {
      this.resetTransaksiHarian();
      return 0;
    }
    return parseInt(localStorage.getItem(this.KEY_TRANSAKSI_HARI) || '0');
  },

  resetTransaksiHarian() {
    localStorage.setItem(this.KEY_TRANSAKSI_HARI, '0');
    localStorage.setItem(this.KEY_TANGGAL, this.getTanggalHariIni());
  },

  tambahTransaksiHarian(jumlah) {
    const sekarang = this.getTransaksiHariIni();
    localStorage.setItem(this.KEY_TRANSAKSI_HARI, sekarang + jumlah);
    localStorage.setItem(this.KEY_TANGGAL, this.getTanggalHariIni());
  },

  bisaTransaksi(jumlah) {
    const sudah = this.getTransaksiHariIni();
    return (sudah + jumlah) <= CARD_DATA.batasTransaksiHarian;
  },

  topUp(jumlah) {
    if (jumlah <= 0) return { ok: false, pesan: 'Jumlah top-up tidak valid.' };
    const saldoBaru = this.getSaldo() + jumlah;
    this.setSaldo(saldoBaru);
    return { ok: true, saldoBaru, pesan: `Top-up Rp${jumlah.toLocaleString('id-ID')} berhasil. Saldo: Rp${saldoBaru.toLocaleString('id-ID')}` };
  },

  bayar(jumlah) {
    const saldo = this.getSaldo();
    if (jumlah <= 0) return { ok: false, pesan: 'Jumlah pembayaran tidak valid.' };
    if (saldo < jumlah) return { ok: false, pesan: `Saldo tidak cukup. Saldo: Rp${saldo.toLocaleString('id-ID')}` };
    if (!this.bisaTransaksi(jumlah)) {
      const sisa = CARD_DATA.batasTransaksiHarian - this.getTransaksiHariIni();
      return { ok: false, pesan: `Batas transaksi harian Rp${CARD_DATA.batasTransaksiHarian.toLocaleString('id-ID')} hampir tercapai. Sisa batas: Rp${sisa.toLocaleString('id-ID')}` };
    }
    const saldoBaru = saldo - jumlah;
    this.setSaldo(saldoBaru);
    this.tambahTransaksiHarian(jumlah);
    return { ok: true, saldoBaru, pesan: `Pembayaran Rp${jumlah.toLocaleString('id-ID')} berhasil. Saldo tersisa: Rp${saldoBaru.toLocaleString('id-ID')}` };
  },

  formatRupiah(val) {
    return 'Rp' + val.toLocaleString('id-ID');
  }
};
