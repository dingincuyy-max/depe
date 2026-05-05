exports.index = (req, res) => {
    res.send('Ini adalah halaman daftar buku')
}

exports.detail = (req, res) => {
    res.send(`Detail judul buku: ${req.params.judul}`)
}