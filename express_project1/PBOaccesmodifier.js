class Siswa {
    nama;
    jurusan;

    #nilai;
    constructor(nama, jurusan, nilai) {
        this.nama = nama;
        this.jurusan = jurusan;
        this.#nilai = nilai;
    }

    tampilkandata() {
        console.log(`Nama    : ${this.nama}`);
        console.log(`Jurusan   : ${this.jurusan}`);
        console.log(`Nilai   : ${this.#nilai}`);
    }

    getNilai() {
        return this.#nilai;
    }
    setNilai(nilaiBaru) {
        this.#nilai = nilaiBaru;
    }
}
// const siswa1 = new Siswa("Andi", "RPL", 85);
// siswa1.tampilkandata();
class Siswatelkom extends Siswa {
    constructor(nama, jurusan, nilai) {
        super(nama, jurusan, nilai);
    }
    tampilkanjurusan() {
        console.log(`Jurusan Saya Adalah : ${this.jurusan}`);
    }
}
const siswa1 = new Siswa ("Ando", "RPL", 85);
siswa1.nama = "burhan andromeda";
siswa1.setNilai (90);
siswa1.tampilkandata();
const siswa2 = new Siswatelkom ("Budi", "TKJ", 80);
siswa2.tampilkanjurusan();