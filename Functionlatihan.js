
// function hitungKehadiran(data) {
//     let hadir = 0, izin = 0, sakit = 0, alpha = 0; 
//     for (let i = 0; i < data.length; i++) {
//       if (data[i] === "H") hadir++;
//       else if (data[i] === "I") izin++;
//       else if (data[i] === "S") sakit++;
//       else if (data[i] === "A") alpha++;
//     }
//     return { hadir, izin, sakit, alpha };
//   }
//     function tampilLaporan(nama, data) {
//     const hasil = hitungKehadiran(data);
//     console.log("Rekap Kehadiran Siswa 1 minggu dari senin sampai sabtu");
//     console.log("Nama   :", nama);
//     console.log("Data   :", data.join(" "));
//     console.log("Hadir  :", hasil.hadir);
//     console.log("Izin   :", hasil.izin);
//     console.log("Sakit  :", hasil.sakit);
//     console.log("Alpha  :", hasil.alpha);
//     console.log("==");

//   }
//     let nama = "Dimas";
//     let data = ["H", "I", "H", "S", "H", "A", ];
//     tampilLaporan(nama, data);
//     let nama2 = "Rina";
//     let data2 = ["H", "H", "H", "H", "H", "H", ];
//     tampilLaporan(nama2, data2);
//     let nama3 = "Budi";
//     let data3 = ["A", "A", "S", "I", "H", "H", ];
//     tampilLaporan(nama3, data3);

function hitungKehadiran(data) {
  let hadir = 0, izin = 0, sakit = 0, alpha = 0;

  for (let i = 0; i < data.length; i++) {
    if (data[i] === "H") hadir++;
    else if (data[i] === "I") izin++;
    else if (data[i] === "S") sakit++;
    else if (data[i] === "A") alpha++;
  }
  return { hadir, izin, sakit, alpha };
}
function tampilLaporan(nama, nis, kelas, data) {
  const hasil = hitungKehadiran(data);
  console.log("Rekap Kehadiran Siswa 1 minggu (Senin - Sabtu)");
  console.log("Nama   :", nama);
  console.log("NIS    :", nis);
  console.log("Kelas  :", kelas);
  console.log("Data   :", data.join(" "));
  console.log("Hadir  :", hasil.hadir);
  console.log("Izin   :", hasil.izin);
  console.log("Sakit  :", hasil.sakit);
  console.log("Alpha  :", hasil.alpha);
  let status = [];
  if (hasil.sakit >= 2) {
    status.push("Harus menyertakan surat keterangan dokter.");
  }
  if (hasil.alpha >= 2) {
    status.push("Butuh pemanggilan orang tua.");
  }
  if (hasil.izin >= 2) {
    status.push("Harus menyertakan surat izin.");
  }
  if (status.length > 0) {
    console.log("Status :", status.join(" "));
  } else {
    console.log("Status : Tidak ada keterangan khusus.");
  }
  console.log("==\n");
}
tampilLaporan("Sultan pecinta mie ayam", "202401", "X RPL 4", ["H", "I", "S", "S", "H", "A"]);
tampilLaporan("Asraf pecinta coto makassar", "202402", "X RPL 4", ["H", "H", "H", "H", "H", "H"]);
tampilLaporan("Zaky pecinta coto makassar", "202403", "X RPL 4", ["A", "A", "S", "I", "H", "H"]);

