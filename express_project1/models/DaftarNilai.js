class DaftarNilai {
    constructor(nama, DaftarNilai) {
        this.nama = nama;
        this.DaftarNilai = DaftarNilai;//array
    }
    hitungTotal() {
        let total = 0;
        for (let i = 0; i < this.DaftarNilai.length; i++) {
            total += this.DaftarNilai[i];
        }
        return total;
    }
    hitungRataRata() {
        return (this.hitungTotal() / this.DaftarNilai.length).toFixed(2);
    }}
    module.exports = DaftarNilai;
