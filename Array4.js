let nilaiSiswa = [85, 90, 78, 92, 88];
let total = nilaiSiswa.reduce((jumlah, nilai) => jumlah + nilai, 0)
let rataRata = total / nilaiSiswa.length;
console.log("Daftar Nilai Siswa",  nilaiSiswa);
console.log("Total Nilai Siswa: ",  total);
console.log("Rata-Rata Nilai Siswa: ", rataRata);
let kategori =
    rataRata >= 90 ? "Sangat baik" :
    rataRata >= 80 ? "Baik" :
    rataRata >= 70 ? "Cukup" : "perlu bimbingan";
console.log("Kategori: " + kategori);

// function hitungNilai() {
//   let input = document.getElementById("nilaiInput").value;
//   let nilaiSiswa = input.split(",").map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
//   if (nilaiSiswa.length === 0) return;

//   let total = nilaiSiswa.reduce((a, b) => a + b, 0);
//   let rataRata = total / nilaiSiswa.length;
//   let kategori =
//     rataRata >= 90 ? "Sangat baik" :
//     rataRata >= 80 ? "Baik" :
//     rataRata >= 70 ? "Cukup" : "Perlu bimbingan";

//   document.getElementById("output").innerHTML = `
//     <p>Total: ${total}</p>
//     <p>Rata-rata: ${rataRata.toFixed(2)}</p>
//     <p>Kategori: ${kategori}</p>
//   `;
// }

// document.getElementById("hitungBtn").addEventListener("click", hitungNilai);
// document.getElementById("nilaiInput").addEventListener("keypress", e => {
//   if (e.key === "Enter") hitungNilai();
// });
