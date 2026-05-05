const DaftarNilai = require("./DaftarNilai");
const { TKJ } = require("./Nilaisiswa");
class TKJ extends DaftarNilai {
  hitungNilai() {
    return `Nilai ${this.nama} :Teknik Komputer dan Jaringan`;
  }
}
module.exports = TKJ;