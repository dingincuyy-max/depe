let nilai = 80


if (nilai >= 90) {
    console.log("Kategori : A (sangat baik)")
}
else if (nilai >= 75) {
    console.log("Kategori : B (baik)")
}
else if (nilai >= 60) {
    console.log("Kategori : C (cukup)")
}
else {
    console.log("Kategori : D (kurang)")
}
let grade;
switch (true) {
    case (nilai >= 90):
        grade = "A";
        break;
    case (nilai >= 75):
        grade = "B";
        break;
    case (nilai >= 60):
        grade = "C";
        break;
    default:
        grade = "D";
        break;
}
console.log("Grade menggunakan switch : ", grade);

let data = (nilai >= 70) ? "Lulus" : "Tidak Lulus";
console.log("Status kelulusan : ", data);