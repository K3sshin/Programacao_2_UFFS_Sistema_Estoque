const express = require('express');
const setorController = require('../controllers/setorController');

const router = express.Router();

router.get('/', setorController.listarTodos);

module.exports = router;