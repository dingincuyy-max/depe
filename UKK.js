// let produkList = [
//   { NamaBarang: "Earphone", Harga: 120000},
//   { NamaBarang: "Powerbank", Harga: 250000},  
//   { NamaBarang: "Charger", Harga: 75000}, 
//   { NamaBarang: "Bluetooth Speaker", Harga:300000},
// ]

// let HargaSatuan=[
// {Earphone:120000},
// {Powerbank:250000},
// {Charger:75000},
// {BluetoothSpeaker:300000},
// ]

// let stock={
//         "Earphone":15,
//         "Powerbank":8,   
//         "charger":0,
//         "Bluetooth Speaker":5,
// };function cekStock(stock, produkList) {
//   for (let i = 0; i < produkList.length; i++) {
//     let NamaBarang = produkList[i].NamaBarang;

//   if (stock[NamaBarang ] >= 10) {
//     return `Produk ${NamaBarang}, Aman. Jumlah stock: ${stock}, Harga satuan: ${HargaSatuan}`;
//   } else if (stock[NamaBarang] >= 1) {
//     return `Produk ${NamaBarang}, Menipis. Jumlah stock: ${stock}, Harga satuan: ${HargaSatuan}`;
//   } else {
//     return `Produk ${NamaBarang} Habis.`;
//   }
//   }
// }

// let RataRata={}
// let totalnilaiAset=(745000 * 28)
// console.log("-----------------------------------")
// produkList.forEach(function(item) {
   
//     console.log(cekStock(stock, [item]));
// });
//  console.log("Jumlah stock=" + stock)
// console.log("---------------------------------")
// console.log("Total Nilai aset gudang", + totalnilaiAset )

let produkList = [
  { NamaBarang: "Earphone", Harga: 120000},
  { NamaBarang: "Powerbank", Harga: 250000},  
  { NamaBarang: "Charger", Harga: 75000}, 
  { NamaBarang: "Bluetooth Speaker", Harga:300000},
]

let HargaSatuan=[
{Earphone:120000},
{Powerbank:250000},
{Charger:75000},
{BluetoothSpeaker:300000},
]

let stock={
        "Earphone":15,
        "Powerbank":8,   
        "charger":0,
        "Bluetooth Speaker":5,
};function cekStock(stock, produkList) {
  for (let i = 0; i < produkList.length; i++) {
    let NamaBarang = produkList[i].NamaBarang;
 if (stock[NamaBarang ] >= 10) {
    return `Produk ${NamaBarang}, Aman.`;
  } else if (stock[NamaBarang] >= 1) {
    return `Produk ${NamaBarang}, Menipis.`;
  } else {
    return `Produk ${NamaBarang} Habis.`;
  }
  }
}


let totalAset = HargaSatuan.reduce((a,b)=>a+b,0);
      let rata = totalAset / produkList.length;
     

let totalnilaiAset=(745000 * 28)
console.log("-----------------------------------")
produkList.forEach(function(item) {
   
    console.log(cekStock(stock, [item]));
});
 console.log("Jumlah stock=" + stock)
console.log("---------------------------------")
console.log("Total Nilai aset gudang", + totalnilaiAset )
console.log("Rata-Rata Nilai barang per produk", + rata)