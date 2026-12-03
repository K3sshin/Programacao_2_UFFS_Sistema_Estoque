const app = require('./src/app');
const sequelize = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await sequelize.authenticate();

        console.log('Conexão com o PostgreSql realizada com sucesso!');

        app.listen(PORT, () => {
            console.log(`Server rodando na porta ${PORT}`);
        });

    } catch (error) {
        console.error('Erro ao iniciar o server:', error.message);
    }
}

iniciarServidor();