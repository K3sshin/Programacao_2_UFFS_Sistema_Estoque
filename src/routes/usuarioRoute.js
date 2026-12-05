const express = require('express');
const usuarioController = require('../controllers/usuarioController');

const router = express.Router();

router.get('/', usuarioController.listarTodos);

router.get('/:id', usuarioController.buscarPorId);

router.post('/', usuarioController.cadastrar);

router.put('/:id', usuarioController.atualizar);

router.delete('/:id', usuarioController.excluir);

module.exports = router;