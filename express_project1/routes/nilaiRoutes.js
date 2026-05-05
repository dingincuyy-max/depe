const express = require("express");
const router = express.Router();
const nilaiController = require("../controllers/nilaiController");

router.get("/nilai", nilaiController.formNilai);
router.post("/nilai", nilaiController.prosesNilai);
module.exports = router;