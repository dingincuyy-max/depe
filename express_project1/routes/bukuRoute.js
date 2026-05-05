const express = require('express')
const router = express.Router()
const bukuControllers = require('../controllers/bukuControllers')

router.get('/', bukuControllers.index)
router.get('/:judul', bukuControllers.detail)


module.exports = router