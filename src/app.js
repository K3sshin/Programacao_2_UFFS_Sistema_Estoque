const express = require('express');

const clienteRoute = require('./routes/clienteRoute');
const produtoRoute = require('./routes/produtoRoute');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'Sistema de Estoque funcionando!'
    });
});

app.use('/clientes', clienteRoute);
app.use('/produtos', produtoRoute);

module.exports = app;