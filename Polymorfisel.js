class Hewan {
    suara() {
        console.log("Hewan  mengeluarkan suara");
    }   
}
class Kucing extends Hewan {
    suara() {
        console.log("Meow");
    }   
}
class Tikus extends Hewan {
    suara() {
        console.log("psst psst...");
    }
}
const kucing = new Kucing();
const tikus = new Tikus();
kucing.suara(); // Output: Meow
tikus.suara(); // Output: psst psst...87