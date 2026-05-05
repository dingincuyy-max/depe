const Produk = require('../models/Produk');

exports.createProduk = (req, res) => {
    const produk1 = new Produk('Laptop', 15000000, 10);
    res.send(`
        Nama Produk: ${produk1.nama} <br>
        Harga Produk: Rp ${produk1.harga} <br>
        Diskon: ${produk1.diskon}% <br>
        Harga Setelah Diskon: ${produk1.hitungDiskon()}
    `);
}
