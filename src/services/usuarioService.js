const bcrypt = require('bcrypt');

const usuarioRepository =
    require('../repositories/usuarioRepository');

const setorRepository =
    require('../repositories/setorRepository');

function erro(mensagem, status) {
    const error = new Error(mensagem);
    error.status = status;
    return error;
}

function validarId(id) {
    const numero = Number(id);

    if (!Number.isInteger(numero) ||
        numero <= 0 ||
        numero > 2147483647) {

        throw erro('ID inválido.', 400);
    }

    return numero;
}

function selecionarCampos(dados) {

    if (!dados || typeof dados !== 'object' ||
        Array.isArray(dados)) {

        throw erro('Dados inválidos.', 400);
    }

    const camposPermitidos = [
        'nome',
        'login',
        'senha',
        'funcao',
        'tipo_acesso',
        'fk_id_setor'
    ];

    const usuario = {};

    for (const campo of camposPermitidos) {
        if (dados[campo] !== undefined) {
            usuario[campo] = dados[campo];
        }
    }

    return usuario;
}

function validarSenha(senha) {

    if (typeof senha !== 'string' ||
        senha.length < 8 ||
        !senha.trim() ||
        Buffer.byteLength(senha, 'utf8') > 72) {

        throw erro(
            'A senha deve ter pelo menos 8 caracteres e no máximo 72 bytes.',
            400
        );
    }
}

async function validarDados(dados) {

    if (typeof dados.nome !== 'string' ||
        !dados.nome.trim() ||
        dados.nome.length > 150) {

        throw erro('Nome inválido.', 400);
    }

    if (typeof dados.login !== 'string' ||
        !dados.login.trim() ||
        dados.login.length > 100) {

        throw erro('Login inválido.', 400);
    }

    dados.nome = dados.nome.trim();
    dados.login = dados.login.trim();

    if (dados.funcao != null &&
        (typeof dados.funcao !== 'string' ||
         dados.funcao.length > 100)) {

        throw erro('Função inválida.', 400);
    }

    const tiposPermitidos = [
        'administrador',
        'suporte',
        'tecnico',
        'comercial',
        'financeiro'
    ];

    if (!tiposPermitidos.includes(dados.tipo_acesso)) {
        throw erro('Tipo de acesso inválido.', 400);
    }

    dados.fk_id_setor = validarId(dados.fk_id_setor);

    const setor = await setorRepository.buscarPorId(
        dados.fk_id_setor
    );

    if (!setor) {
        throw erro('Setor não encontrado.', 400);
    }
}

async function listarTodos(query = {}) {
    return await usuarioRepository.listarTodos(query);
}

async function buscarPorId(id) {

    id = validarId(id);

    const usuario = await usuarioRepository.buscarPorId(id);

    if (!usuario) {
        throw erro('Usuário não encontrado.', 404);
    }

    return usuario;
}

async function cadastrar(dados) {

    dados = selecionarCampos(dados);

    await validarDados(dados);

    validarSenha(dados.senha);

    const usuarioExistente =
        await usuarioRepository.buscarPorLogin(dados.login);

    if (usuarioExistente) {
        throw erro('Login já cadastrado.', 409);
    }

    dados.senha = await bcrypt.hash(dados.senha, 10);

    return await usuarioRepository.cadastrar(dados);
}

async function atualizar(id, dados) {

    const usuario = await buscarPorId(id);

    dados = selecionarCampos(dados);

    if (
    usuario.tipo_acesso === 'administrador' &&
    dados.tipo_acesso !== undefined &&
    dados.tipo_acesso !== 'administrador'
) {
    throw erro(
        'Não é permitido alterar o perfil de um administrador.',
        403
    );
}
    const dadosAtualizados = {
        ...usuario.toJSON(),
        ...dados
    };

    await validarDados(dadosAtualizados);

    if (dados.login !== undefined) {

        const usuarioExistente =
            await usuarioRepository.buscarPorLogin(
                dadosAtualizados.login
            );

        if (usuarioExistente &&
            usuarioExistente.id_usuario !== usuario.id_usuario) {

            throw erro('Login já cadastrado.', 409);
        }
    }

    for (const campo of Object.keys(dados)) {
        dados[campo] = dadosAtualizados[campo];
    }

    if (dados.senha !== undefined) {
        validarSenha(dados.senha);

        dados.senha = await bcrypt.hash(dados.senha, 10);
    }

    const atualizado = await usuarioRepository.atualizar(
        usuario.id_usuario,
        dados
    );

    if (!atualizado) {
        throw erro('Usuário não encontrado.', 404);
    }

    return atualizado;
}

async function excluir(id) {

    const usuario = await buscarPorId(id);

    if (usuario.tipo_acesso === 'administrador') {
    throw erro(
        'Não é permitido excluir um administrador.',
        403
    );
}

    const quantidade = await usuarioRepository.excluir(
        usuario.id_usuario
    );

    if (quantidade === 0) {
        throw erro('Usuário não encontrado.', 404);
    }

    return quantidade;
}

module.exports = {
    listarTodos,
    buscarPorId,
    cadastrar,
    atualizar,
    excluir
};