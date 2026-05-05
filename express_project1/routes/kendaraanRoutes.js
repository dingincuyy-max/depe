const express = require("express");
const Router = express.Router();
const kendaraanController = require("../controllers/kendaraanController");
Router.get('/:tipe', kendaraanController.jalankan);

module.exports = Router;