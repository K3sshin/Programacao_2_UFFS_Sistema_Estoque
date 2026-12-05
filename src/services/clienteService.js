const clienteRepository = require('../repositories/clienteRepository');

function erro(mensagem, status) {
    const error = new Error(mensagem);
    error.status = status;
    return error;
}

function validarId(id) {
    const numero = Number(id);

    if (!Number.isInteger(numero) || numero <= 0 || numero > 2147483647) {
        throw erro('ID inválido.', 400);
    }

    return numero;
}

function selecionarCampos(dados) {
    if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
        throw erro('Dados inválidos.', 400);
    }

    const camposPermitidos = [
        'nome',
        'telefone_contato',
        'cpf',
        'email',
        'endereco',
        'data_nascimento'
    ];

    const cliente = {};

    for (const campo of camposPermitidos) {
        if (dados[campo] !== undefined) {
            cliente[campo] = dados[campo];
        }
    }

    return cliente;
}

function validarDados(dados) {
    if (typeof dados.nome !== 'string' || !dados.nome.trim()) {
        throw erro('O nome é obrigatório.', 400);
    }

    if (typeof dados.cpf !== 'string' || !dados.cpf.trim()) {
        throw erro('O CPF é obrigatório.', 400);
    }

    dados.nome = dados.nome.trim();
    dados.cpf = dados.cpf.replace(/[.\-\s]/g, '');

    if (!/^\d{11}$/.test(dados.cpf)) {
        throw erro('O CPF deve conter 11 dígitos.', 400);
    }

    if (dados.nome.length > 150) {
        throw erro('O nome deve ter até 150 caracteres.', 400);
    }

    if (dados.email != null && dados.email !== '') {
        if (
            typeof dados.email !== 'string' ||
            dados.email.length > 255 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)
        ) {
            throw erro('E-mail inválido.', 400);
        }
    }

    if (dados.endereco != null &&
        (typeof dados.endereco !== 'string' ||
         dados.endereco.length > 255)) {
        throw erro('Endereço inválido.', 400);
    }
}

async function listarTodos(query = {}) {
    return await clienteRepository.listarTodos(query);
}

async function buscarPorId(id) {
    id = validarId(id);

    const cliente = await clienteRepository.buscarPorId(id);

    if (!cliente) {
        throw erro('Cliente não encontrado.', 404);
    }

    return cliente;
}

async function cadastrar(dados) {
    dados = selecionarCampos(dados);

    validarDados(dados);

    const clienteExistente =
        await clienteRepository.buscarPorCpf(dados.cpf);

    if (clienteExistente) {
        throw erro('CPF já cadastrado.', 409);
    }

    return await clienteRepository.cadastrar(dados);
}

async function atualizar(id, dados) {
    const cliente = await buscarPorId(id);

    dados = selecionarCampos(dados);

    const dadosAtualizados = {
        ...cliente.toJSON(),
        ...dados
    };

    validarDados(dadosAtualizados);

    if (dados.cpf !== undefined) {
        dados.cpf = dadosAtualizados.cpf;

        const clienteExistente =
            await clienteRepository.buscarPorCpf(dados.cpf);

        if (clienteExistente &&
            clienteExistente.id_cliente !== cliente.id_cliente) {
            throw erro('CPF já cadastrado.', 409);
        }
    }

    if (dados.nome !== undefined) {
        dados.nome = dadosAtualizados.nome;
    }

    return await clienteRepository.atualizar(cliente.id_cliente, dados);
}

async function excluir(id) {
    const cliente = await buscarPorId(id);

    return await clienteRepository.excluir(cliente.id_cliente);
}

module.exports = {
    listarTodos,
    buscarPorId,
    cadastrar,
    atualizar,
    excluir
};