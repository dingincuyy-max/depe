const Nilai = require('../models/Nilai');
const renderPage = (nama = "", nilai = "", hasil = "") => {
    return `
    <h2>Form Input Nilai</h2>
    <form method="POST" action="/nilai">
        <label for="nama">Nama:</label>
        <input type="text" id="nama" name="nama" value="${nama}" required><br><br>
        <label for="nilai">Nilai:</label>
        <input type="number" id="nilai" name="nilai" value="${nilai}" required><br><br>
        <button type="submit">Proses</button>
    </form>
    <hr>
    ${hasil}
    `;
};
//Get => tampil form saja
exports.formNilai = (req, res) => {
    res.send(renderPage());
}
//Post => proses form
exports.prosesNilai = (req, res) => {
    const nama = req.body.nama;
    const nilaiAngka = parseInt(req.body.nilai);
    const siswa = new Nilai(nama, nilaiAngka);
    
    const hasil = `
    <h3>Hasil Penilaian</h3>
    Nama: ${siswa.nama}<br>
    <br>Nilai Angka: ${siswa.nilaiAngka}</br>
    <br>Nilai Huruf: ${siswa.konversiNilai()}</br>
    `;
    res.send(renderPage(nama, Nilai, hasil));
};