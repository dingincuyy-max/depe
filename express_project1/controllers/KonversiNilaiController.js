const Nilai = require('../models/KonversiNilai');

exports.getNilai = (req, res) => {
    const nama = req.query.nama;
    const nilaiAngka = parseInt(req.query.nilaiAngka);

    const nilai = new Nilai(nama, nilaiAngka);

    res.send(`
        Nama: ${nilai.nama} <br>
        Nilai Angka: ${nilai.nilaiAngka} <br>
        Nilai Huruf: ${nilai.KonversiNilai()}
    `);
};