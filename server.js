const app = require('./src/app');
const sequelize = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        if (
    !process.env.JWT_SECRET ||
    process.env.JWT_SECRET.length < 32
    ) {
    throw new Error('Configure uma JWT_SECRET segura no .env.');
    }
        await sequelize.authenticate();

        console.log('Conexão com o PostgreSql realizada com sucesso!');

        app.listen(PORT, '127.0.0.1', () => {
            console.log(`Server rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Erro ao iniciar o server:', error.message);
    }
}

iniciarServidor();