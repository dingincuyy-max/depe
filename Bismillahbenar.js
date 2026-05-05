
let siswa = [
  { nama: "Andi", nilai: [80, 75, 90, 85] },
  { nama: "Budi", nilai: [60, 70, 65, 55] },
  { nama: "Citra", nilai: [95, 88, 92, 90] }
];
function hitungRataRata(nilai) {
  let total = 0;
  for (let i = 0; i < nilai.length; i++) {
    total += nilai[i];
  }
  return total / nilai.length;
}
function tentukanKategori(rata) {
  if (rata >= 90) return "Sangat Baik";
  else if (rata >= 75) return "Baik";
  else if (rata >= 60) return "Cukup";
  else return "Perlu Bimbingan";
}
function tampilkanLaporan() {
  console.log("📘 Laporan Nilai Tugas Harian — Kelas X RPL");
  console.log("--------------------------------------------------------");
  console.log("Nama\t\tNilai\t\t\tRata-rata\tKategori");
  console.log("--------------------------------------------------------");
  for (let i = 0; i < siswa.length; i++) {
    let data = siswa[i];
    let rata = hitungRataRata(data.nilai);
    let kategori = tentukanKategori(rata);
    console.log(
` ${data.nama}\t${data.nilai.join(", ")}\t\t${rata.toFixed(2)}\t${kategori}`
    );
  }
}
tampilkanLaporan();