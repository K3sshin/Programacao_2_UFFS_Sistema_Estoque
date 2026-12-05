const express = require('express');

const clienteController =
    require('../controllers/clienteController');

const router = express.Router();

router.get('/', clienteController.listarTodos);

router.get('/:id', clienteController.buscarPorId);

router.post('/', clienteController.cadastrar);

router.put('/:id', clienteController.atualizar);

router.delete('/:id', clienteController.excluir);

module.exports = router;