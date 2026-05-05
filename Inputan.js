// const baca = require('readline-sync');
// let ulang;
// do{
//     let nama = baca.question("Siapa nama anda? ");
//     let nis = baca.question("Berapa nis anda? ");
//     console.log(`Hi, $(nama) salam kenal`);
//     ulang = baca.keyInYN("Apakah ingin mengulangi lagi")
// }while (ulang)
//     console.log("Program selesai");

const readline = require("readline")

const r1 = readline.createInterface({
input:process.stdin,
output:process.stdout
});

r1.question('Masukkan nama anda: ',(answer)=>{
    console.log("Selamat Pagi "+ answer);
    r1.close();
})