const express = require("express");
const router = express.Router();
const nilaiController = require("../controllers/KonversiNilaiController");

router.get("/nilai", nilaiController.getNilai);
module.exports = router;