
const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

const listaPedido = document.getElementById('itens-pedido');
const totalPedido = document.getElementById('total-pedido');
const ValorPagamento = document.querySelector('[data-campo="valor"]');

const detalhesPagamento = document.getElementById('Detalhes-pagamento');

const botaoFinalizar = document.getElementById('Finalizar-Compra');
const botaoCarrinho = document.getElementById('Carrinho');

const confirmacao = document.getElementById('confirmacao');

confirmacao.style.display = 'none';

let formaSelecionada = '';
let chavePix = '';


// Formatar valores em reais

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}


// Carregar pedido

function carregarPedido() {
    listaPedido.innerHTML = '';

    if (carrinho.length === 0) {
        listaPedido.textContent = 'Nenhum produto no pedido.';

        totalPedido.textContent = 'Valor total: R$ 0,00';
        ValorPagamento.textContent = 'Valor total: R$ 0,00';

        return;
    }

    let total = 0;

    carrinho.forEach(produto => {

        const item = document.createElement('li');

        const imagem = document.createElement('img');
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;

        const informacoes = document.createElement('span');

        const subtotalProduto = produto.preco * produto.quantidade;

        informacoes.textContent =
            `${produto.nome} x${produto.quantidade} (${formatarMoeda(subtotalProduto)})`;

        item.append(imagem, informacoes);

        listaPedido.appendChild(item);

        total += subtotalProduto;
    });

    totalPedido.textContent = 'Valor total: ' + formatarMoeda(total);

    ValorPagamento.textContent = 'Valor total: ' + formatarMoeda(total);
}

carregarPedido();


// Gerar chave PIX aleatória

function gerarChavePix() {

    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

    chavePix = '';

    for (let i = 0; i < 32; i++) {
        chavePix += caracteres.charAt(
            Math.floor(Math.random() * caracteres.length)
        );
    }

    return chavePix;
}


// Selecionar forma de pagamento

document.querySelectorAll('[data-forma]').forEach(botao => {

    botao.addEventListener('click', function(event) {

        event.preventDefault();

        formaSelecionada = this.dataset.forma;


        // PIX

        if (formaSelecionada === 'pix') {

            gerarChavePix();

            detalhesPagamento.innerHTML = `
                <h3>Pagamento via PIX 🔑</h3>

                <p>Sua chave PIX para pagamento:</p>

                <p><strong>${chavePix}</strong></p>

                <button type="button" id="Copiar-Pix">
                    Copiar chave PIX
                </button>

                <p>Chave fictícia para demonstração do projeto.</p>
            `;

            document.getElementById('Copiar-Pix').addEventListener('click', async function() {

                try {
                    await navigator.clipboard.writeText(chavePix);
                    alert('Chave PIX copiada!');
                }
                catch (erro) {
                    alert('Não foi possível copiar a chave.');
                }

            });

        }


        // CARTÃO

        else if (formaSelecionada === 'credito') {

            detalhesPagamento.innerHTML = `
                <h3>Pagamento com Cartão 💳</h3>

                <p>Pagamento selecionado com cartão de crédito.</p>

                <p>O pagamento será simulado ao finalizar a compra.</p>
            `;

        }


        // BOLETO

        else if (formaSelecionada === 'boleto') {

            detalhesPagamento.innerHTML = `
                <h3>Pagamento via Boleto 🧾</h3>

                <p>Sua linha digitável para demonstração:</p>

                <p><strong>34191.79001 01043.510047 91020.150008 8 99990000000000</strong></p>

                <p>Boleto fictício, sem validade para pagamento.</p>
            `;

        }

    });

});


// Voltar para o carrinho

botaoCarrinho.addEventListener('click', function() {

    window.location.href = '../carrinho/carrinho.html';

});


// Finalizar compra

botaoFinalizar.addEventListener('click', function() {

    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    if (formaSelecionada === '') {
        alert('Selecione uma forma de pagamento!');
        return;
    }

    // Esconder informações do pagamento

    document.querySelector('.card').hidden = true;

    document.querySelector('.Compra-Carrinho').hidden = true;

    // Mostrar confirmação

    confirmacao.style.display = 'block';

    // Limpar carrinho

    localStorage.removeItem('carrinho');

});


