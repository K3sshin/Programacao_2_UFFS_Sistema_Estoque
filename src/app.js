const express = require('express');

const clienteRoute = require('./routes/clienteRoute');
const produtoRoute = require('./routes/produtoRoute');
const setorRoute = require('./routes/setorRoute');
const usuarioRoute = require('./routes/usuarioRoute');
const authRoute = require('./routes/authRoute');
const estoqueRoute = require('./routes/estoqueRoute');
const dashboardRoute = require('./routes/dashboardRoute');
const path = require('path');

const { autenticar, autorizar } =
    require('./middlewares/authMiddleware');

const app = express();

app.use(express.json());

app.use(
    '/sistema',
    express.static(
        path.join(__dirname, '..', 'public')
    )
);

app.get('/', (req, res) => {
    res.json({
        mensagem: 'Sistema de Estoque funcionando!'
    });
});

app.use('/auth', authRoute);

app.use(
    '/clientes',
    autenticar,
    autorizar('administrador', 'comercial'),
    clienteRoute
);

app.use(
    '/produtos',
    autenticar,
    produtoRoute
);

app.use(
    '/setores',
    autenticar,
    autorizar('administrador'),
    setorRoute
);

app.use(
    '/usuarios',
    autenticar,
    autorizar('administrador'),
    usuarioRoute
);

app.use(
    '/estoque',
    autenticar,
    autorizar('administrador', 'suporte', 'tecnico'),
    estoqueRoute
);

app.use(
    '/dashboard',
    autenticar,
    dashboardRoute
);

module.exports = app;
