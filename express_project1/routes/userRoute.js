const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');

router.get('/test', userController.createUser);

module.exports = router;