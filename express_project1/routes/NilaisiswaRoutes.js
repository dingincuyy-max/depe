const express = require("express");
const router = express.Router();
const NilaisiswaController = require("../controllers/NilaisiswaControllers");

router.get("/Nilaisiswa", NilaisiswaController.getNilaisiswa);
router.post("/Nilaisiswa", NilaisiswaController.hitungNilai);
module.exports = router;