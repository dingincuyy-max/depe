const Kendaraan = require("./Kendaraan");
class Pesawat extends Kendaraan{
    jalan(){
        return "Kendaraan ini untuk transportasi udara";
    }
}
module.exports = Pesawat;