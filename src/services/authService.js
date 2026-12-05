const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const usuarioRepository =
    require('../repositories/usuarioRepository');

function erro(mensagem, status) {
    const error = new Error(mensagem);
    error.status = status;
    return error;
}

async function login(dados) {

    if (!dados ||
        typeof dados.login !== 'string' ||
        typeof dados.senha !== 'string' ||
        !dados.login.trim() ||
        !dados.senha ||
        Buffer.byteLength(dados.senha, 'utf8') > 72) {

        throw erro('Informe login e senha válidos.', 400);
    }

    const usuario =
        await usuarioRepository.buscarParaAutenticacao(
            dados.login.trim()
        );

    if (!usuario) {
        throw erro('Login ou senha incorretos.', 401);
    }

    const senhaValida = await bcrypt.compare(
        dados.senha,
        usuario.senha
    );

    if (!senhaValida) {
        throw erro('Login ou senha incorretos.', 401);
    }

    const token = jwt.sign(
        {
            id_usuario: usuario.id_usuario
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '8h',
            algorithm: 'HS256',
            issuer: 'sistema-estoque'
        }
    );

    return {
        mensagem: 'Login realizado com sucesso.',
        token,
        usuario: {
            id_usuario: usuario.id_usuario,
            nome: usuario.nome,
            login: usuario.login,
            tipo_acesso: usuario.tipo_acesso,
            fk_id_setor: usuario.fk_id_setor
        }
    };
}

module.exports = {
    login
};