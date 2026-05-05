function hitungRataRata(nilai1, nilai2, nilai3) {
  let rataRata = (nilai1 + nilai2 + nilai3) / 3;
  let keterangan = rataRata >= 70 ? "Lulus" : "Tidak Lulus";

  console.log("Rata-rata Nilai : " + rataRata.toFixed(2));
  console.log("Keterangan      : " + keterangan);
  console.log("Nilai Matematika :" + nilai1); 
  console.log("Nilai Bahasa Indonesia :" + nilai2);
  console.log("Nilai Bahasa Inggris :" + nilai3);
}

function tampilkanBiodata(nama, jurusan, hobi) {
  console.log(" BIODATA SISWA");
  console.log("Nama     : " + nama);
  console.log("Jurusan  : " + jurusan);
  console.log("Hobi     : " + hobi);
}
tampilkanBiodata("Zikru Ash Shiddiq", "Rekayasa Perangkat Lunak", "Bermain Game");
hitungRataRata(89, 75, 98);