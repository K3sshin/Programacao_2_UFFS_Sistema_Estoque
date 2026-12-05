const express = require('express');

const estoqueController =
    require('../controllers/estoqueController');

const router = express.Router();

router.get('/', estoqueController.listarTodos);

module.exports = router;