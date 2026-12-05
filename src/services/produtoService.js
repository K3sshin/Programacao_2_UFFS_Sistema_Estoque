const produtoRepository = require('../repositories/produtoRepository');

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
        'marca',
        'modelo',
        'mec_address',
        'valor',
        'tipo_produto'
    ];

    const produto = {};

    for (const campo of camposPermitidos) {
        if (dados[campo] !== undefined) {
            produto[campo] = dados[campo];
        }
    }

    return produto;
}

function validarDados(dados) {

    if (typeof dados.marca !== 'string' ||
        !dados.marca.trim() ||
        dados.marca.length > 100) {

        throw erro('Marca inválida.', 400);
    }

    if (typeof dados.modelo !== 'string' ||
        !dados.modelo.trim() ||
        dados.modelo.length > 100) {

        throw erro('Modelo inválido.', 400);
    }

    if (typeof dados.mec_address !== 'string') {
        throw erro('O endereço MAC é obrigatório.', 400);
    }

    dados.mec_address =
        dados.mec_address.trim().toUpperCase().replace(/-/g, ':');

    const formatoMac = /^([0-9A-F]{2}:){5}[0-9A-F]{2}$/;

    if (!formatoMac.test(dados.mec_address)) {
        throw erro('Endereço MAC inválido.', 400);
    }

    if (
        !['string', 'number'].includes(typeof dados.valor) ||
        !/^\d{1,16}(\.\d{1,2})?$/.test(String(dados.valor))
    ) {
        throw erro('Valor do produto inválido.', 400);
    }

    const tiposPermitidos = [
        'ONU',
        'ONT',
        'ROTEADOR'
    ];

    if (!tiposPermitidos.includes(dados.tipo_produto)) {
        throw erro('Tipo de produto inválido.', 400);
    }

    dados.marca = dados.marca.trim();
    dados.modelo = dados.modelo.trim();
}

async function listarTodos(query = {}) {
    return await produtoRepository.listarTodos(query);
}

async function buscarPorId(id) {
    id = validarId(id);

    const produto = await produtoRepository.buscarPorId(id);

    if (!produto) {
        throw erro('Produto não encontrado.', 404);
    }

    return produto;
}

async function cadastrar(dados) {
    dados = selecionarCampos(dados);

    validarDados(dados);

    const produtoExistente =
        await produtoRepository.buscarPorMac(dados.mec_address);

    if (produtoExistente) {
        throw erro('Endereço MAC já cadastrado.', 409);
    }

    return await produtoRepository.cadastrar(dados);
}

async function atualizar(id, dados) {
    const produto = await buscarPorId(id);

    dados = selecionarCampos(dados);

    const dadosAtualizados = {
        ...produto.toJSON(),
        ...dados
    };

    validarDados(dadosAtualizados);

    if (dados.mec_address !== undefined) {

        const produtoExistente =
            await produtoRepository.buscarPorMac(
                dadosAtualizados.mec_address
            );

        if (produtoExistente &&
            produtoExistente.id_produto !== produto.id_produto) {

            throw erro('Endereço MAC já cadastrado.', 409);
        }
    }

    for (const campo of Object.keys(dados)) {
        dados[campo] = dadosAtualizados[campo];
    }

    const atualizado = await produtoRepository.atualizar(
        produto.id_produto,
        dados
    );

    if (!atualizado) {
        throw erro('Produto não encontrado.', 404);
    }

    return atualizado;
}

async function excluir(id) {
    const produto = await buscarPorId(id);

    const quantidade = await produtoRepository.excluir(
        produto.id_produto
    );

    if (quantidade === 0) {
        throw erro('Produto não encontrado.', 404);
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