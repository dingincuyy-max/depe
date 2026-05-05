const express = require('express');
const router = express.Router();
const produkController = require('../controllers/Produkcontroller');

router.get("/femboy", produkController.createProduk);
module.exports = router;