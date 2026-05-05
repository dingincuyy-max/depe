const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.sendFile('./index.html', {root: __dirname})
})
app.get('/tentang', (req, res) => {
    res.send('Ini adalah halaman about')
})
app.get('/home', (req, res) => {
    res.send('Ini adalah halaman home')
})

app.get('/siswa/:nama', (req, res) => {//parameter
    res.send(`Halo nama saya ${req.params.nama}`)
})

app.get('/kelas', (req, res) => {
    const kelas = req.query.nama
    res.send(`Nama kelas: ${kelas}`)
})
app.use('/user', require('./routes/userRoute'))
app.use('/buku', require('./routes/bukuRoute'))
app.use('/produk', require('./routes/produkRoutes'))
app.use('/konversi', require('./routes/KonversiNilaiRoutes'))
app.use(express.urlencoded({ extended: true }))
app.use('/', require('./routes/nilaiRoutes'))
// app.use('/daftarnilai', require('./routes/daftarnilaiRoutes'))
app.use('/', require('./routes/NilaisiswaRoutes'))
   
app.use('/kendaraan', require('./routes/kendaraanRoutes'))
app.use('/', (req, res) => {
    res.status(404)
    res.send('Wsg bby :3 404 Not Found UwU')

})
app.listen(port, () => {
    console.log(`Server berjalan di port${port}`)
})
