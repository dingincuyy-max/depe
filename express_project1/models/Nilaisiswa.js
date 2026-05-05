class Siswa {
  constructor(nama) {
    this.nama = nama;
  }

  hitungNilai() {
    return "Nilai umum";
  }
}

class RPL extends Siswa {
  hitungNilai() {
    return `Nilai ${this.nama} : Logika Pemrograman`;
  }
}

class TKJ extends Siswa {
  hitungNilai() {
    return `Nilai ${this.nama} : Jaringan Komputer`;
  }
}

class DKV extends Siswa {
  hitungNilai() {
    return `Nilai ${this.nama} : Desain Grafis`;
  }
}
module.exports = { RPL, TKJ, DKV };