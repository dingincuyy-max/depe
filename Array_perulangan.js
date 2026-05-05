// let warna = ["merah", "kuning", "hijau", "biru", "ungu",];

// warna ke-1 : Merah
// for (let i = warna.length - 1; i >= 0; i--) (untuk menampilkan dari belakang)

// for (let i = 0; i < warna.length; i++)
//     console.log("warna ke-" + (i+1) + " : " + warna[i]);

let buah = ["apel", "jeruk", "mangga", "pisang", "semangka"];
buah.forEach(function(item, index) {
    console.log("buah yang ke-" + (index + 1) + ":" + item);
})