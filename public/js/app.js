// Configurações reutilizadas pelas três telas CRUD.
const $ = id => document.getElementById(id);
const todos = ['administrador','suporte','tecnico','comercial','financeiro'];
const permissoes = {
    dashboard: todos, clientes: ['administrador','comercial'], produtos: todos,
    usuarios: ['administrador'], estoque: ['administrador','suporte','tecnico']
};
const titulos = {dashboard:'Dashboard',clientes:'Clientes',produtos:'Produtos',usuarios:'Colaboradores',estoque:'Estoque'};
const dinheiro = v => v == null || v === '' ? '—' : Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const entidades = {
    clientes: {
        id:'id_cliente', singular:'cliente', editar:permissoes.clientes,
        busca:'Nome ou CPF', ordem:['nome','cpf','id_cliente'],
        colunas:[['id_cliente','ID'],['nome','Nome'],['cpf','CPF'],['telefone_contato','Telefone'],['email','E-mail'],['endereco','Endereço'],['data_nascimento','Nascimento']],
        campos:[['nome','Nome','text',true,150],['cpf','CPF','text',true,14],['telefone_contato','Telefone','tel',false,20],['email','E-mail','email',false,255],['endereco','Endereço','text',false,255],['data_nascimento','Data de nascimento','date',false]]
    },
    produtos: {
        id:'id_produto', singular:'produto', editar:['administrador','suporte','comercial'],
        busca:'Marca ou modelo', ordem:['marca','modelo','valor','tipo_produto','id_produto'],
        colunas:[['id_produto','ID'],['marca','Marca'],['modelo','Modelo'],['mec_address','MAC'],['tipo_produto','Tipo'],['valor','Valor',dinheiro]],
        campos:[['marca','Marca','text',true,100],['modelo','Modelo','text',true,100],['mec_address','Endereço MAC','text',true,17],['valor','Valor (R$)','number',true],['tipo_produto','Tipo','select',true,['ONU','ONT','ROTEADOR']]]
    },
    usuarios: {
        id:'id_usuario', singular:'colaborador', editar:['administrador'],
        busca:'Nome ou login', ordem:['nome','login','tipo_acesso','id_usuario'],
        colunas:[['id_usuario','ID'],['nome','Nome'],['login','Login'],['funcao','Função'],['tipo_acesso','Perfil'],['setor','Setor',v=>v?.nome ?? '—']],
        campos:[['nome','Nome','text',true,150],['login','Login','text',true,100],['senha','Senha','password',true,72],['funcao','Função','text',false,100],['tipo_acesso','Perfil de acesso','select',true,todos],['fk_id_setor','Setor','setor',true]]
    }
};
const rotulos = {nome:'Nome',cpf:'CPF',marca:'Marca',modelo:'Modelo',valor:'Valor',tipo_produto:'Tipo',login:'Login',tipo_acesso:'Perfil',id_cliente:'ID',id_produto:'ID',id_usuario:'ID'};
let paginaAtual = 'dashboard';
let versao = 0;
let editor = null;
let salvando = false;
const conteudo = $('conteudo');
const dialogo = $('dialogo');
function el(tag, texto = '', classe = '') {
    const node = document.createElement(tag);
    if (texto !== '') node.textContent = texto;
    if (classe) node.className = classe;
    return node;
}
function botao(texto, acao, classe='') {
    const b = el('button',texto,classe); b.type='button'; b.addEventListener('click',acao); return b;
}
function aviso(texto='', falha=false) {
    $('aviso').textContent=texto; $('aviso').hidden=!texto; $('aviso').className=falha?'falha':'';
}
function permitido(p) { return Boolean(sessao && permissoes[p]?.includes(sessao.usuario.tipo_acesso)); }
function vigente(v,s) { return versao === v && sessao === s && Boolean(s); }
function podeEditar(p) { return entidades[p]?.editar.includes(sessao?.usuario.tipo_acesso); }
$('formLogin').addEventListener('submit', async e => {
    e.preventDefault(); $('erroLogin').textContent=''; $('botaoLogin').disabled=true;
    try {
        const r=await api('/auth/login','POST',{login:$('login').value.trim(),senha:$('senha').value});
        if (!r?.token || !r?.usuario) throw new Error('Resposta de login inválida.');
        sessao=r; $('formLogin').reset(); $('telaLogin').hidden=true; $('telaSistema').hidden=false;
        $('nomeUsuario').textContent=r.usuario.nome; $('perfilUsuario').textContent=r.usuario.tipo_acesso;
        $('avatar').textContent=(r.usuario.nome || 'U').slice(0,1).toUpperCase();
        $('dataAtual').textContent=new Date().toLocaleDateString('pt-BR');
        document.querySelectorAll('#menu button').forEach(b=>b.hidden=!permitido(b.dataset.pagina));
        navegar('dashboard');
    } catch(err) { $('erroLogin').textContent=err.message; $('senha').value=''; }
    finally { $('botaoLogin').disabled=false; }
});
function sair(mensagem='') {
    ++versao; sessao=null; editor=null; if(dialogo.open) dialogo.close();
    $('telaSistema').hidden=true; $('telaLogin').hidden=false; $('formLogin').reset();
    $('camposRegistro').replaceChildren(); conteudo.replaceChildren(); aviso(); $('erroLogin').textContent=mensagem;
}
$('botaoSair').addEventListener('click',()=>sair());
document.addEventListener('sessaoExpirada',()=>sair('Sessão expirada. Entre novamente.'));
document.querySelectorAll('#menu button').forEach(b=>b.addEventListener('click',()=>navegar(b.dataset.pagina)));
async function navegar(pagina, mensagem='') {
    if (!permitido(pagina)) return;
    const v=++versao, s=sessao;
    paginaAtual=pagina; aviso(mensagem); if(dialogo.open) dialogo.close(); editor=null;
    $('tituloPagina').textContent=titulos[pagina];
    document.querySelectorAll('#menu button').forEach(b=>{
        const ativo=b.dataset.pagina===pagina; b.classList.toggle('ativo',ativo);
        if(ativo) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
    });
    conteudo.textContent='Carregando...'; conteudo.setAttribute('aria-busy','true');
    try {
        if (pagina==='dashboard') {
            const dados=await api('/dashboard'); if(vigente(v,s)) dashboard(dados);
        } else if(pagina==='estoque') {
            const dados=await api('/estoque'); if(vigente(v,s)) estoque(dados);
        } else if(vigente(v,s)) {
            await montarCRUD(pagina,v,s);
        }
    } catch(err) { if(vigente(v,s)) {conteudo.textContent=''; aviso(err.message,true);} }
    finally {if(vigente(v,s)) conteudo.setAttribute('aria-busy','false');}
}
function dashboard(dados) {
    const cards=el('div','','indicadores');
    for(const [chave,titulo] of [['total_clientes','Clientes cadastrados'],['total_produtos','Produtos cadastrados'],['total_usuarios','Colaboradores'],['total_estoque','Registros de estoque']]) {
        if(dados[chave]===undefined) continue;
        const card=el('article','','indicador'); card.append(el('h3',titulo),el('strong',dados[chave])); cards.append(card);
    }
    const painel=el('section','','painel'); painel.append(el('h2','Produtos por tipo'));
    const tipos=dados.produtos_por_tipo || [], maior=Math.max(1,...tipos.map(t=>Number(t.quantidade)));
    for(const t of tipos) {
        const linha=el('div','','linha-grafico'), rotulo=el('div','','rotulo-grafico'), fundo=el('div','','barra-fundo'), barra=el('div','','barra');
        rotulo.append(el('span',t.tipo_produto),el('strong',t.quantidade)); barra.style.width=`${100*Number(t.quantidade)/maior}%`; fundo.append(barra); linha.append(rotulo,fundo); painel.append(linha);
    }
    if(!tipos.length) painel.append(el('p','Nenhum produto cadastrado.','muted'));
    conteudo.replaceChildren(cards,painel);
}
function tabela(colunas, dados, acoes=null) {
    if (!Array.isArray(dados)) throw new Error('A API não retornou uma lista de registros.');
    const wrap=el('div','','tabela-wrap'), table=el('table'), head=el('thead'), hr=el('tr'), body=el('tbody');
    for(const [,titulo] of colunas) {const th=el('th',titulo);th.scope='col';hr.append(th);}
    if(acoes) {const th=el('th','Ações');th.scope='col';hr.append(th);}
    head.append(hr);
    for(const item of dados) {
        const tr=el('tr');
        for(const [chave,,formatar] of colunas) tr.append(el('td',formatar?formatar(item[chave]):item[chave]??'—'));
        if(acoes) {const td=el('td');td.append(acoes(item));tr.append(td);} body.append(tr);
    }
    if(!dados.length){const tr=el('tr'),td=el('td','Nenhum registro encontrado.');td.colSpan=colunas.length+(acoes?1:0);tr.append(td);body.append(tr);}
    table.append(head,body);wrap.append(table);return wrap;
}
function campoToolbar(titulo,controle,classe) {const label=el('label',titulo,classe);label.append(controle);return label;}
function selectOpcoes(opcoes) {const s=el('select');for(const [v,t] of opcoes){const o=el('option',t);o.value=v;s.append(o);}return s;}
async function montarCRUD(p,v,s) {
    const cfg=entidades[p], painel=el('section','','painel'), form=el('form','','toolbar'), lista=el('div');
    const busca=el('input');busca.type='search';busca.placeholder=cfg.busca;busca.maxLength=150;
    const ordem=selectOpcoes(cfg.ordem.map(c=>[c,rotulos[c]||c])), direcao=selectOpcoes([['ASC','Crescente'],['DESC','Decrescente']]);
    const pesquisar=el('button','Pesquisar');pesquisar.type='submit';
    form.append(campoToolbar('Buscar',busca,'busca'),campoToolbar('Ordenar por',ordem,'filtro'),campoToolbar('Direção',direcao,'filtro'),pesquisar);
    if(podeEditar(p)) form.append(botao('Novo cadastro',()=>abrirEditor(p,null,carregar)));
    painel.append(form,lista);conteudo.replaceChildren(painel);
    let consulta=0;
    async function carregar() {
        const c=++consulta; lista.textContent='Carregando registros...';
        try {
            const params=new URLSearchParams({busca:busca.value,ordenarPor:ordem.value,direcao:direcao.value});
            const dados=await api(`/${p}?${params}`);if(!vigente(v,s)||c!==consulta)return;
            const acoes=podeEditar(p)?item=>{
                const grupo=el('div','','acoes');grupo.append(botao('Editar',()=>abrirEditor(p,item,carregar),'secundario'));
                if(p!=='usuarios'||item.tipo_acesso!=='administrador') grupo.append(botao('Excluir',()=>excluir(p,item,carregar),'perigo'));
                return grupo;
            }:null;
            lista.replaceChildren(tabela(cfg.colunas,dados,acoes),el('p',`${dados.length} registro(s) encontrado(s).`,'rodape-tabela'));
        } catch(err) {if(vigente(v,s)&&c===consulta)lista.replaceChildren(el('p',err.message,'erro'));}
    }
    form.addEventListener('submit',e=>{e.preventDefault();carregar();});
    ordem.addEventListener('change',carregar);direcao.addEventListener('change',carregar);
    await carregar();
}
function estoque(dados) {
    const painel=el('section','','painel');painel.append(el('h2','Equipamentos vinculados ao estoque'),el('p','Consulta somente leitura. Cada registro de estoque permite o vínculo com apenas um produto.','nota'));
    painel.append(tabela([['id_estoque','Estoque'],['saldo_estoque','Saldo do estoque'],['id_produto','Produto ID'],['marca','Marca'],['modelo','Modelo'],['mec_address','MAC'],['tipo_produto','Tipo'],['valor','Valor',dinheiro]],dados));
    conteudo.replaceChildren(painel);
}
async function abrirEditor(p,item,recarregar) {
    if(!podeEditar(p)||salvando)return;
    const cfg=entidades[p], v=versao,s=sessao;
    try {
        const setores=p==='usuarios'?await api('/setores'):[];
        if(!vigente(v,s))return;
        editor={p,item,recarregar,v,s};$('tituloDialogo').textContent=`${item?'Editar':'Cadastrar'} ${cfg.singular}`;
        $('erroRegistro').textContent='';$('camposRegistro').replaceChildren();
        for(const [chave,titulo,tipo,obrigatorio,extra] of cfg.campos) {
            const label=el('label',titulo+(chave==='senha'&&item?' (opcional na edição)':''));
            let input;
            if(tipo==='select'||tipo==='setor') {
                const opcoes=tipo==='setor'?setores.map(t=>[String(t.id_setor),t.nome]):extra.map(t=>[t,t]);
                input=selectOpcoes([['','Selecione...'],...opcoes]);
            } else {input=el('input');input.type=tipo;if(typeof extra==='number')input.maxLength=extra;}
            input.name=chave;input.required=obrigatorio&&!(chave==='senha'&&item);
            if(chave==='senha'){input.minLength=8;input.autocomplete='new-password';}
            if(chave==='valor'){input.min='0';input.step='0.01';}
            if(chave==='telefone_contato')input.pattern='[0-9]{1,20}';
            if(chave==='mec_address')input.placeholder='00:11:22:AA:BB:CC';
            if(chave==='cpf')input.placeholder='000.000.000-00';
            input.value=chave==='senha'?'':item?.[chave]??'';
            if(chave==='tipo_acesso'&&item?.tipo_acesso==='administrador')input.disabled=true;
            label.append(input);$('camposRegistro').append(label);
        }
        if(!dialogo.open)dialogo.showModal();
    } catch(err){if(vigente(v,s))aviso(err.message,true);}
}
for(const id of ['fecharDialogo','cancelarRegistro'])$(id).addEventListener('click',()=>{if(!salvando)dialogo.close();});
dialogo.addEventListener('cancel',e=>{if(salvando)e.preventDefault();});
dialogo.addEventListener('close',()=>{editor=null;$('camposRegistro').replaceChildren();});
$('formRegistro').addEventListener('submit',async e=>{
    e.preventDefault();if(!editor||salvando)return;
    const atual=editor,{p,item,recarregar,v,s}=atual,cfg=entidades[p],dados={};
    for(const [chave,valor] of new FormData(e.currentTarget)) {
        if(chave==='senha'&&!valor&&item)continue;
        if(chave==='senha') {if(new TextEncoder().encode(valor).length>72){$('erroRegistro').textContent='A senha deve ter no máximo 72 bytes.';return;}dados[chave]=valor;continue;}
        dados[chave]=chave==='fk_id_setor'?Number(valor):valor.trim()||null;
    }
    salvando=true;$('salvarRegistro').disabled=true;$('erroRegistro').textContent='';
    try {
        await api(item?`/${p}/${item[cfg.id]}`:`/${p}`,item?'PUT':'POST',dados);
        if(vigente(v,s)&&editor===atual){dialogo.close();aviso('Registro salvo com sucesso.');await recarregar();}
    } catch(err){if(editor===atual&&vigente(v,s))$('erroRegistro').textContent=err.message;}
    finally {salvando=false;$('salvarRegistro').disabled=false;}
});
async function excluir(p,item,recarregar) {
    if(!podeEditar(p))return;
    const cfg=entidades[p], v=versao,s=sessao;
    if(!confirm(`Confirma a exclusão do ${cfg.singular} #${item[cfg.id]}?`))return;
    try {await api(`/${p}/${item[cfg.id]}`,'DELETE');if(vigente(v,s)){aviso('Registro excluído com sucesso.');await recarregar();}}
    catch(err){if(vigente(v,s))aviso(err.message,true);}
}
