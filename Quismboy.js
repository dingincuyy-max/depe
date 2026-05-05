let namaSiswa = ["Burhan", "Faisal", "Anwar", "Atok", "Rahman"];
let nilaiSiswa = [76, 20, 67, 80, 90];
let total = nilaiSiswa.reduce((jumlah, nilai) => jumlah + nilai, 0);
let rataRata = total / nilaiSiswa.length;
let Gabungan = namaSiswa.map((nama, index) => {
    return { nama: nama, nilai: nilaiSiswa[index], grade:
        nilaiSiswa[index] >= 90 ? "A" :
        nilaiSiswa[index] >= 85 ? "B" :
        nilaiSiswa[index] >= 70 ? "C" :
        nilaiSiswa[index] >= 55 ? "D" : "F"
    , status:
        nilaiSiswa[index] >= 70 ? "Lulus" : "Remedial"
    };
}); 
console.log(Gabungan);
console.log("Total Nilai Siswa: ", total);
console.log("Rata-Rata Nilai Siswa: ", rataRata);
console.log("Status kelulusan kelas: ", rataRata >= 70 ? "Lulus Rata-Rata" : "Belum memenuhi Rata-Rata");