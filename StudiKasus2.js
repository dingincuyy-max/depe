let Nama1="Sariroti";
let Qty1=5;

let Nama2="Indomie";
let Qty2=4;

let Nama3="Teh pucuk";
let Qty3=6;

    let stock={
        "Sariroti":10,
        "Indomie":2,
        "Teh pucuk":20
};function cekStok(stock, produkList) {
  for (let i = 0; i < produkList.length; i++) {
    let nama = produkList[i].nama;
    let qty = produkList[i].qty;

  if (stock[nama] >= qty) {
    return `Produk ${nama} Yang Dibutuhkan: ${qty}, Aman. Stock Tersisa: ${stock[nama] - qty}`;
  } else if (stock[nama] < qty) {
    return `Produk ${nama} Yang Dibutuhkan: ${qty}, Menipis. Stok Tersisa: ${stock[nama]}`;
  } else {
    return `Produk ${nama} Habis.`;
  }
  }
}
let produkList = [
  { nama: Nama1, qty: Qty1 },
  { nama: Nama2, qty: Qty2 },
  { nama: Nama3, qty: Qty3 }
];
produkList.forEach(function(item) {
    console.log(cekStok(stock, [item]));
});
