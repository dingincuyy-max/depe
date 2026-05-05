// let umur = 20;
// let PunyaSIM = true;
// let kendaraan = "Motor";

// if (umur>=17){
//     if (PunyaSIM==true){
//     if (kendaraan="Motor"){
//         console.log("Boleh Mengendarai Motor");
//     } else {
//         console.log("Boleh Mengemudi");
//     }
//   }
// } else { console.log("Tidak Ada SIM")}
// <<<----------->>>

// let cuaca = "hujan";
// let suhu = "Dingin";

// switch (cuaca) {
//     case "cerah":
//         console.log("Cuaca Cerah😏");
//         switch (suhu) {
//             case "Panas":
//                 console.log("Pakai baju tipis dan topi");
//                 break;
//             case "sejuk":
//                 console.log("Pakai baju biasa saja");
//                 break;
//             default:
//                 console.log("Suhu tidak diketahui");
//         }
//         break;
//     case "hujan":
//         console.log("Cuaca Hujan🌧️");
//         switch (suhu) {
//             case "Dingin":
//                 console.log("Pakai jaket dan payung");
//                 break;
//             case "Hangat":
//                 console.log("Bawa payung sudah cukup");
//                 break;
//             default:
//                 console.log("Suhu tidak diketahui");
//         }
//         break;
//         default:
//         console.log("Cuaca tidak diketahui");

// }

let cuaca = "cerah";
let suhu = "panas";
if (cuaca === "cerah") {
    console.log("Cuaca Cerah😏")
    if (suhu === "panas") {
        console.log("Pakai baju tipis dan topi");
    } else if (suhu === "sejuk") {
        console.log("Pakai baju biasa saja");
    } else {
        console.log("Suhu tidak diketahui");
    }
} else if (cuaca === "hujan") {
    console.log("Cuaca Hujan🌧️")
    if (suhu === "dingin") {
        console.log("Pakai jaket dan payung");
    } else if (suhu === "hangat") {
        console.log("Bawa payung sudah cukup");
    } else {
        console.log("Suhu tidak diketahui");
    }
} else {
    console.log("Cuaca tidak diketahui");
}
          