let produkList = [
  { NamaBarang: "Earphone", Harga: 120000 },
  { NamaBarang: "Powerbank", Harga: 250000 },
  { NamaBarang: "Charger", Harga: 75000 },
  { NamaBarang: "Bluetooth Speaker", Harga: 300000 },
];

let stock = {
  "Earphone": 15,
  "Powerbank": 8,
  "Charger": 0,
  "Bluetooth Speaker": 5,
};

function cekStock(stock, produkList) {
  let hasil = "";

  for (let i = 0; i < produkList.length; i++) {
    let NamaBarang = produkList[i].NamaBarang;
    let jumlah = stock[NamaBarang];

    if (jumlah >= 10) {
      hasil += Produk `${NamaBarang}, Aman. Jumlah stock: ${jumlah}, Harga satuan: ${produkList[i].Harga}\n`;
    } else if (jumlah >= 1) {
      hasil += Produk `${NamaBarang}, Menipis. Jumlah stock: ${jumlah}, Harga satuan: ${produkList[i].Harga}\n`;
    } else {
      hasil += Produk `${NamaBarang} Habis.\n`;
    }
  }

  return hasil;
}

let totalnilaiAset = (745000 * 28);

console.log("-----------------------------------");
console.log(cekStock(stock, produkList));
console.log("-----------------------------------");
console.log("Total Nilai aset gudang:", totalnilaiAset);
