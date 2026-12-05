const express = require('express');

const produtoController =
    require('../controllers/produtoController');

const { autorizar } =
    require('../middlewares/authMiddleware');

const router = express.Router();

const consultar = autorizar(
    'administrador',
    'suporte',
    'tecnico',
    'comercial',
    'financeiro'
);

const gerenciar = autorizar(
    'administrador',
    'suporte',
    'comercial'
);

router.get('/', consultar, produtoController.listarTodos);

router.get('/:id', consultar, produtoController.buscarPorId);

router.post('/', gerenciar, produtoController.cadastrar);

router.put('/:id', gerenciar, produtoController.atualizar);

router.delete('/:id', gerenciar, produtoController.excluir);

module.exports = router;