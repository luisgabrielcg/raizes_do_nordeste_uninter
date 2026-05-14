// Cardápios por unidade/filial
let cardapioCentro = [
    { id: 1, nome: "Cuscuz com Carne de Sol", preco: 18.00 },
    { id: 2, nome: "Tapioca de Coco e Leite Condensado", preco: 12.50 },
    { id: 3, nome: "Bolo de Rolo (Fatia)", preco: 9.00 },
    { id: 4, nome: "Café Regional", preco: 5.50 },
    { id: 5, nome: "(Promoção) Combo Tapioca + Café", preco: 15.00 },
    { id: 6, nome: "Escondidinho de Charque", preco: 22.00 }
];

let cardapioEstacao = [
    { id: 1, nome: "Baião de Dois", preco: 19.00 },
    { id: 2, nome: "(Promoção) Combo Tapioca + Café", preco: 15.00 },
    { id: 3, nome: "Acarajé", preco: 25.00 },
    { id: 4, nome: "Suco de Cajá", preco: 6.00 },
    { id: 5, nome: "Moqueca Nordestina", preco: 80.00 },
    { id: 6, nome: "Arrumadinho", preco: 20.00 }
];

let cardapioNoemia = [
    { id: 1, nome: "Macaxeira com Carne de Sol", preco: 17.00 },
    { id: 2, nome: "Mungunzá", preco: 10.00 },
    { id: 3, nome: "Peixe Frito com Pirão", preco: 25.00 },
    { id: 4, nome: "(Promoção) Combo Tapioca + Café", preco: 15.00 },
    { id: 5, nome: "Sarapatel", preco: 21.00 },
    { id: 6, nome: "Caldinho de Feijão", preco: 9.00 }
];

let produtos = [];     
let carrinho = [];
let pontosGanhos = 0;

// Função pra trocar de tela
function trocarTela(ocultar, mostrar) {
    document.getElementById(ocultar).style.display = 'none';
    document.getElementById(mostrar).style.display = 'block';
}

// LOGIN - Erro caso o nome/senha não estiver preenchido ou o checkbox do LGPD não estiver marcado
function realizarLogin() {
    let nome = document.getElementById('nome').value;
    let aceite = document.getElementById('aceite-lgpd').checked;
    if (nome == "" || aceite == false) {
        alert("Erro: Informe seu nome e aceite os termos LGPD.");
        return;
    }
    trocarTela('tela-login', 'tela-unidade');
}

// Carrega o cardápio da unidade
function carregarCardapio() {
    let select = document.getElementById('unidade-select');
    let valorUnidade = select.value;
    let textoUnidade = select.options[select.selectedIndex].text;
    document.getElementById('titulo-unidade').innerText = "Unidade: " + textoUnidade;

    // escolhe qual array de produtos usar conforme a unidade/filial
    if (valorUnidade == "centro") {
        produtos = cardapioCentro;
    } else if (valorUnidade == "estacao") {
        produtos = cardapioEstacao;
    } else if (valorUnidade == "noemia") {
        produtos = cardapioNoemia;
    }
    
    // limpa carrinho ao trocar de unidade (ao finalizar o pedido)
    carrinho = [];
    atualizarCarrinho();
    
    let container = document.getElementById('lista-produtos');
    container.innerHTML = "";
    for (let i = 0; i < produtos.length; i++) {
        let p = produtos[i];
        let div = document.createElement('div');
        div.className = 'item-cardapio';
        div.innerHTML = `
            <div class="info-produto">
                <strong>${p.nome}</strong>
                <span>R$ ${p.preco.toFixed(2)}</span>
            </div>
            <button onclick="adicionarItem(${p.id})" class="botao-adicionar">+</button>
        `;
        container.appendChild(div);
    }
    trocarTela('tela-unidade', 'tela-cardapio');
}

function adicionarItem(id) {
    let produto = produtos.find(p => p.id == id);
    carrinho.push(produto);
    atualizarCarrinho();
}

function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    let listaDiv = document.getElementById('itens-carrinho');
    listaDiv.innerHTML = "";
    let total = 0;
    for (let i = 0; i < carrinho.length; i++) {
        total += carrinho[i].preco;
        let itemDiv = document.createElement('div');
        itemDiv.className = 'linha-item';
        itemDiv.innerHTML = `
            <span>${carrinho[i].nome}</span>
            <button onclick="removerItem(${i})" class="botao-remover">Remover</button>
        `;
        listaDiv.appendChild(itemDiv);
    }
    document.getElementById('total-carrinho').innerText = total.toFixed(2);
}

function irParaPagamento() {
    if (carrinho.length == 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    let sub = document.getElementById('total-carrinho').innerText;
    document.getElementById('pagamento-subtotal').innerText = sub;
    document.getElementById('pagamento-final').innerText = sub;
    atualizarInterfacePagamento();
    trocarTela('tela-cardapio', 'tela-pagamento');
}

// ATUALIZA PAGAMENTO (PIX com desconto)
function atualizarInterfacePagamento() {
    let metodo = document.getElementById('metodo-pagamento').value;
    let subtotal = parseFloat(document.getElementById('total-carrinho').innerText);
    let formCartao = document.getElementById('form-cartao');
    let boxPix = document.getElementById('info-pix');
    let linhaDesconto = document.getElementById('txt-desconto');
    
    let totalFinal = subtotal;
    if (metodo == 'pix') {         // mostra o campo pix e oculta o cartão
        formCartao.style.display = 'none';
        boxPix.style.display = 'block';
        linhaDesconto.style.display = 'block';
        let desconto = subtotal * 0.05;
        totalFinal = subtotal - desconto;
        document.getElementById('valor-desconto').innerText = desconto.toFixed(2);
    } else {         // volta a exibir os campos do cartão
        formCartao.style.display = 'block';
        boxPix.style.display = 'none';
        linhaDesconto.style.display = 'none';
    }
    document.getElementById('pagamento-final').innerText = totalFinal.toFixed(2);
}

function validarEConfirmar() {
    let metodo = document.getElementById('metodo-pagamento').value;
    if (metodo == 'cartao') {
        let num = document.getElementById('card-num').value.replace(/\s/g, '');
        if (num.length < 16) {
            alert("Número de cartão inválido (16 dígitos).");
            return;
        }
    }
    // 1 ponto a cada R$10 gastos
    let totalPago = parseFloat(document.getElementById('pagamento-final').innerText);
    pontosGanhos = Math.floor(totalPago / 10);
    document.getElementById('mensagem-pontos').innerHTML = `Você ganhou ${pontosGanhos} pontos!`;
    
    trocarTela('tela-pagamento', 'tela-status');
    animarStatus();
}

// Faz o efeito de progressão do pedido (10%->50%->100%)
function animarStatus() {
    let statusEl = document.getElementById('status-texto');
    let barra = document.getElementById('barra-progresso');
    statusEl.innerText = "Recebido";
    barra.style.width = "10%";
    setTimeout(function() {
        statusEl.innerText = "Em Preparação";
        barra.style.width = "50%";
    }, 2500);
    setTimeout(function() {
        statusEl.innerText = "Pronto para Retirada!";
        barra.style.width = "100%";
    }, 6000);
}
// reseta tudo para o próximo cliente
function iniciarNovoPedido() {
    carrinho = [];
    document.getElementById('total-carrinho').innerText = "0.00";
    document.getElementById('itens-carrinho').innerHTML = "";
    pontosGanhos = 0;
    
    document.getElementById('nome').value = "";
    document.getElementById('cpf').value = "";
    document.getElementById('aceite-lgpd').checked = false;
    
    trocarTela('tela-status', 'tela-login');
}