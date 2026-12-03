const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'O sistema esta funcionando!'
    });
});

module.exports = app;