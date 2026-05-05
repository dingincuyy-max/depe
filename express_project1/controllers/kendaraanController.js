const Mobil = require("../models/Mobil");
const Pesawat = require("../models/Pesawat");
exports.jalankan = (req, res) => {
    const {tipe} = req.params;
    let kendaraan;
    if(tipe === "mobil"){
        kendaraan = new Mobil();
    } else if(tipe === "pesawat"){
        kendaraan = new Pesawat();
    } else {
        return res.send("Tipe kendaraan tidak dikenali");
    }
    res.send(kendaraan.jalan());
}