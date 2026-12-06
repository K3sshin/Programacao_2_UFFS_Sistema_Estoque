// O JWT permanece apenas em memória; recarregar a página encerra a sessão local.
let sessao = null;
async function api(rota, metodo = 'GET', dados = null) {
    const sessaoInicial = sessao;
    const headers = {};
    if (dados !== null) headers['Content-Type'] = 'application/json';
    if (sessaoInicial?.token) headers.Authorization = `Bearer ${sessaoInicial.token}`;
    let resposta;
    try {
        resposta = await fetch(rota, {
            method: metodo, headers, cache: 'no-store',
            ...(dados !== null ? { body: JSON.stringify(dados) } : {})
        });
    } catch {
        throw new Error('Não foi possível conectar ao servidor.');
    }
    const resultado = await resposta.json().catch(() => null);
    if (!resposta.ok) {
        if (resposta.status === 401 && sessaoInicial && sessao === sessaoInicial) {
            document.dispatchEvent(new Event('sessaoExpirada'));
        }
        throw new Error(resultado?.mensagem || `Erro HTTP ${resposta.status}.`);
    }
    if (resultado === null && resposta.status !== 204) throw new Error('Resposta inesperada do servidor.');
    return resultado;
}
