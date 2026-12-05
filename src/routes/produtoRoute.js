const express = require('express');
const produtoController = require('../controllers/produtoController');

const router = express.Router();

router.get('/', produtoController.listarTodos);

router.get('/:id', produtoController.buscarPorId);

router.post('/', produtoController.cadastrar);

router.put('/:id', produtoController.atualizar);

router.delete('/:id', produtoController.excluir);

module.exports = router;