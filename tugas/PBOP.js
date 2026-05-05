class siswa {
    constructor(nama, nilai,) {
        this.nama = nama;
        this.nilai = nilai;
    }
    cekKelulusan() {
        if (this.nilai >= 75) {
            return "Lulus";
        } else {
            return "Tidak Lulus";
        }
    }
    router() {
        return `Nama: ${this.nama}, Nilai: ${this.nilai}, Status: ${this.cekKelulusan()}`;
    }
}

const siswa1 = new siswa("Andi", 80);
console.log(siswa1.router());