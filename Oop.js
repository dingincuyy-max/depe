class Phaethon {
  
  constructor(nama, ChapterBaru) {
    this.nama = nama; 
    this.Chapter = ChapterBaru;
    this.LevelInterknot = 0;
  }
  tambahLevelInterknot(jumlah) {
    this.LevelInterknot = this.LevelInterknot + jumlah;
    console.log(this.nama + " upgrade interknot level! Sekarang di level: " + this.LevelInterknot);
  }

  perkenalan() {
    console.log("nama phaethon tersebut adalah "+ this.nama + " dan sedang berada di chapter " + this.Chapter);
  }
}

const petualang1 = new Phaethon("Mas Arif", "Chapter mocking bird");
const petualang2 = new Phaethon("Bellek", "Chapter belobog industry");

petualang1.perkenalan();
petualang1.tambahLevelInterknot(37);
petualang2.perkenalan();
petualang2.tambahLevelInterknot(43);