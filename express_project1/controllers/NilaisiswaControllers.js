const {RPL, TKJ, DKV} = require('../models/Nilaisiswa');
exports.hitungNilai = (req, res) => {
    const {nama, jurusan} = req.body;
    let siswa;
    if(jurusan === "RPL"){
        siswa = new RPL(nama);
    } else if(jurusan === "TKJ"){
        siswa = new TKJ(nama);
    } else if(jurusan === "DKV"){
        siswa = new DKV(nama);
    } else {
        return res.send("Jurusan tidak dikenali");
    }
    res.send(siswa.hitungNilai());
}
exports.getNilaisiswa = (req, res) => {
    res.send(`
    <h2>Form Nilai Siswa</h2>
    <form method="POST" action="/Nilaisiswa">
        <label for="nama">Nama:</label>
        <input type="text" id="nama" name="nama" required><br><br>
        <label for="jurusan">Jurusan:</label>
        <select id="jurusan" name="jurusan" required>
            <option value="">Pilih jurusan</option>
            <option value="RPL">RPL</option>
            <option value="TKJ">TKJ</option>
            <option value="DKV">DKV</option>
        </select><br><br>
        <button type="submit">Hitung Nilai</button>
    </form>
    `);
}
