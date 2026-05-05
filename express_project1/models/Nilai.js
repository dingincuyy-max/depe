class Nilai {
    constructor(nama, nilaiAngka) {
        this.nama = nama;
        this.nilaiAngka = nilaiAngka;
    }
    konversiNilai() {
 
        if (this.nilaiAngka >= 85) {
            return 'A';
        } else if (this.nilaiAngka >= 75) {
            return 'B';
        } else if (this.nilaiAngka >= 65) {
            return 'C';
        } else {
            return 'D';
        }
     }
}
module.exports = Nilai;