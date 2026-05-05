const DaftarNilai = require('../models/DaftarNilai');

// exports.getNilai = (req, res) => {
//     //contoh data
//     const nilaiArray = [80, 90, 75];
//     const siswa = new DaftarNilai("Burhan", nilaiArray);
//     res.send(`
//     <h2>Daftar Nilai Siswa</h2>
//     Nama: ${siswa.nama}<br>
//     Nilai: ${siswa.DaftarNilai.join(", ")}<br>
//     Total Nilai: ${siswa.hitungTotal()}<br>
//     Rata-Rata Nilai: ${siswa.hitungRataRata()}
//     `);
// };
const renderPage = (nama = "" , nilaiInput = "", hasil = "") => {
    return `
    <h2>Daftar Nilai Siswa</h2>
    <form method="POST" action="/daftarnilai">
    <label>Nama Siswa:</label><br>
    <input type="text" name="nama" value="${nama}" required><br>
    
    <label>Masukkan Nilai (pisahkan dengan koma):</label><br>
    <input type="text" name="nilai" value="${nilaiInput}" required><br>
    <button type="submit">Simpan</button>
    </form>
    <hr>
    ${hasil}
    `;
}

//GET Method
exports.formNilai = (req, res) => {
    res.send(renderPage());
}

//POST Method
exports.prosesNilai = (req, res) => {
    const nama = req.body.nama;
    const nilaiInput = req.body.nilai;
    const nilaiArray = nilaiInput.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
    const siswa = new DaftarNilai(nama, nilaiArray);

    const hasil = `
    Nama: ${siswa.nama}<br>
    Nilai: ${siswa.DaftarNilai.join(", ")}<br>
    Total Nilai: ${siswa.hitungTotal()}<br>
    Rata-Rata Nilai: ${siswa.hitungRataRata()}
    `;  
    
    res.send(renderPage(nama, nilaiString, hasil));

};