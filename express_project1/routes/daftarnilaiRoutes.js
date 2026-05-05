const express = require("express");
const router = express.Router();
const daftarnilaiController = require('../controllers/daftarnilaiController');  

router.get("/daftarnilai", daftarnilaiController.getDaftarNilai);

module.exports = router;