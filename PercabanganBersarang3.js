//  let daya = 1300;
// let pemakaian = 400;

// if (daya <= 900) {
//   if (pemakaian < 300) {
//     console.log("Tagihan: Rendah");
//   } else {
//     console.log("Tagihan: Sedang");
//   }
// } else {
//   if (daya <= 1300) {
//     if (pemakaian < 400) {
//       console.log("Tagihan: Sedang");     
//     } else {
//       console.log("Tagihan: Tinggi");
//     }
//   } else {
//     console.log("Tagihan: Sangat Tinggi");
//   }
// }

// const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// function hitungTagihan() {
//   rl.question("Masukkan Daya (900/1300/2200): ", (dayaInput) => {
//     const daya = parseInt(dayaInput);

//     rl.question("Masukkan Pemakaian (kWh): ", (pemakaianInput) => {
//       const pemakaian = parseInt(pemakaianInput);

//       if (daya <= 900) {
//         if (pemakaian < 300) {
//           console.log("Tagihan: Rendah");
//         } else {
//           console.log("Tagihan: Sedang");
//         }
//       } else if (daya <= 1300) {
//         if (pemakaian < 400) {
//           console.log("Tagihan: Sedang");
//         } else {
//           console.log("Tagihan: Tinggi");
//         }
//       } else {
//         console.log("Tagihan: Sangat Tinggi");
//       }

//       rl.close();
//     });
//   });
// }

// hitungTagihan();

const hitungTagihan = (daya, pemakaian, nama) => {
  let kategori;

  if (daya <= 900) {
    if (pemakaian < 300) {
      kategori = "Rendah";
    } else {
      kategori = "Sedang";
    }
  } else if (daya <= 1300) {
    if (pemakaian < 400) {
      kategori = "Sedang";
    } else {
      kategori = "Tinggi";
    }
  } else {
    kategori = "Sangat Tinggi";
  }

  console.log(`Halo ${nama}, Tagihan Anda: ${kategori}`);
  return kategori;
};
hitungTagihan(900, 250, "Zub");   
hitungTagihan(1300, 450, "Dina"); 
hitungTagihan(2200, 500, "Rafi");  

