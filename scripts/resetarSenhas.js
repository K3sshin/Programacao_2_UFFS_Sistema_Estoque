const bcrypt = require('bcrypt');
const crypto = require('crypto');

const Usuario = require('../src/models/usuario');
const sequelize = require('../src/config/database');

async function resetarSenhas() {

    try {
        const usuarios = await Usuario.unscoped().findAll();

        for (const usuario of usuarios) {

            if (/^\$2[ab]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(usuario.senha)) {
                continue;
            }

            const senhaTemporaria = crypto
                .randomBytes(15)
                .toString('base64url');

            const hash = await bcrypt.hash(
                senhaTemporaria,
                10
            );

            await usuario.update({
                senha: hash
            });

            console.log('Login:', usuario.login);
            console.log('Perfil:', usuario.tipo_acesso);
            console.log('Senha temporária:', senhaTemporaria);
            console.log('------------------------');
        }

        console.log('Processo concluído!');

    } finally {
        await sequelize.close();
    }
}

resetarSenhas().catch(error => {
    console.error(error.name);
    process.exitCode = 1;
});