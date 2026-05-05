class Produk {
    constructor(nama, harga, diskon) {
        this.nama = nama;
        this.harga = harga;
        this.diskon = diskon;
    }
    hitungDiskon() {
        return (this.harga * this.diskon / 100);
    }
}
module.exports = Produk;
