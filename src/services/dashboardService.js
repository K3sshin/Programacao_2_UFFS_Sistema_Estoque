const dashboardRepository =
    require('../repositories/dashboardRepository');

async function consultar(perfil) {

    const dashboard = {};

    dashboard.total_produtos =
        await dashboardRepository.totalProdutos();

    dashboard.produtos_por_tipo =
        await dashboardRepository.produtosPorTipo();

    if (['administrador', 'comercial'].includes(perfil)) {

        dashboard.total_clientes =
            await dashboardRepository.totalClientes();
    }

    if (perfil === 'administrador') {

        dashboard.total_usuarios =
            await dashboardRepository.totalUsuarios();
    }

    if (
        ['administrador', 'suporte', 'tecnico']
            .includes(perfil)
    ) {

        dashboard.total_estoque =
            await dashboardRepository.totalEstoque();
    }

    return dashboard;
}

module.exports = {
    consultar
};