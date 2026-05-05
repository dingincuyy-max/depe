const Kendaraan = require("./Kendaraan");
class Mobil extends Kendaraan{
    jalan(){ 
        return "Kendaaraan ini untuk transportasi darat";
    }
}
module.exports = Mobil;