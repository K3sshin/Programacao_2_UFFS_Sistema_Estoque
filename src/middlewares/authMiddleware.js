const jwt = require('jsonwebtoken');

const usuarioRepository =
    require('../repositories/usuarioRepository');

async function autenticar(req, res, next) {

    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            mensagem: 'Token não informado.'
        });
    }

    const partes = authorization.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer') {
        return res.status(401).json({
            mensagem: 'Token inválido.'
        });
    }

    const token = partes[1];

    let dados;

    try {
        dados = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ['HS256'],
                issuer: 'sistema-estoque'
            }
        );

    } catch (error) {
        return res.status(401).json({
            mensagem: 'Token inválido ou expirado.'
        });
    }

    if (!Number.isInteger(dados.id_usuario) ||
        dados.id_usuario <= 0) {

        return res.status(401).json({
            mensagem: 'Token inválido.'
        });
    }

    try {
        const usuario =
            await usuarioRepository.buscarPorId(
                dados.id_usuario
            );

        if (!usuario) {
            return res.status(401).json({
                mensagem: 'Usuário não encontrado.'
            });
        }

        req.usuario = usuario;

        return next();

    } catch (error) {
        console.error(error.name);

        return res.status(500).json({
            mensagem: 'Erro interno do servidor.'
        });
    }
}

function autorizar(...perfisPermitidos) {

    return (req, res, next) => {

        if (!req.usuario) {
            return res.status(401).json({
                mensagem: 'Usuário não autenticado.'
            });
        }

        if (!perfisPermitidos.includes(req.usuario.tipo_acesso)) {
            return res.status(403).json({
                mensagem: 'Você não possui permissão.'
            });
        }

        return next();
    };
}

module.exports = {
    autenticar,
    autorizar
};