const subtotalElemento = document.getElementById('subtotal');
const freteElemento = document.getElementById('frete');
const totalElemento = document.getElementById('total');

const listaCarrinho = document.getElementById('lista-carrinho');
const botaoFinalizar = document.getElementById('finalizar-compra');
const botaoLimpar = document.getElementById('limpar-carrinho');

function formatarMoeda (valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

console.log('Javascript do carrinho carregado!');


// recuperar produtos armazenados
function carregarCarrinho() {

    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    listaCarrinho.innerHTML = '';

    // verificar se o carrinho está vazio

    if (carrinho.length === 0) {
        listaCarrinho.textContent = 'Seu carrinho está vazio!';

        subtotalElemento.textContent = formatarMoeda(0);
        totalElemento.textContent = formatarMoeda(0);
        
        return;
    }

    let subtotal = 0;

    //percorrer os produtos do carrinho
    carrinho.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('produto-carrinho');

        const imagem = document.createElement('img');
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;

        const informacoes = document.createElement('div');

        const nome = document.createElement('h2');
        nome.textContent = produto.nome;

        const preco = document.createElement('h3');
        preco.textContent = 'preço: ' + formatarMoeda(produto.preco);

        const quantidade = document.createElement('h3');
        quantidade.textContent = 'Quantidade: ' + produto.quantidade;

        // botão para diminuir quantidade
        const diminuir = document.createElement('button');
        diminuir.textContent = '-';

        diminuir.addEventListener('click', () => {
            alterarQuantidade(produto.id, -1);
        });

        // botão para diminuir quantidade
        const aumentar = document.createElement('button');
        aumentar.textContent = '+';

        aumentar.addEventListener('click', () => {
            alterarQuantidade(produto.id, 1);
        });

        //botão para remover

        const remover = document.createElement('button');
        remover.textContent = 'Remover';

        remover.addEventListener('click', () => {
            removerProduto(produto.id);
        });

        const totalProduto = produto.preco * produto.quantidade;

        const total = document.createElement('h3');
        total.textContent = 'Subtotal: ' + formatarMoeda(totalProduto);

        informacoes.append(nome, preco, quantidade, diminuir, aumentar, remover, total);

        card.append(imagem, informacoes);

        listaCarrinho.appendChild(card);

        subtotal += totalProduto;
    });

    // atualizar valores da compra

    subtotalElemento.textContent = formatarMoeda(subtotal);

    freteElemento.textContent = 'Grátis';

    totalElemento.textContent = formatarMoeda(subtotal);
    
}

// executar ao abrir a página

carregarCarrinho();

// limpar todos os produtos do carrinho
botaoLimpar.addEventListener('click', () => {
    const confirmar = confirm('Deseja mesmo limpar o carrinho?');

    if (confirmar) {
        localStorage.removeItem('carrinho');

        carregarCarrinho();

        alert('Carrinho limpo com Sucesso!');
    }
});

//Finalizar compra 

botaoFinalizar.addEventListener('click', () => {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio');
        return;
    }

    window.location.href = '../pagamento/pagamento.html';
});

function alterarQuantidade(id, valor) {
    
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    const produto = carrinho.find(item => item.id === id);

    if(!produto) return;

    const novaQuantidade = produto.quantidade + valor;

    if (novaQuantidade < 1) {
        alert('A quantidade mínima é 1. Utilize remover para excluir o produto.');
        return;
    }

    if (novaQuantidade > produto.estoque) {
        alert('Estoque máximo atingido');
        return;
    }

    produto.quantidade = novaQuantidade;

    localStorage.setItem('carrinho', JSON.stringify(carrinho));

    carregarCarrinho();

}

// remover produto individualmente

function removerProduto(id) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    carrinho = carrinho.filter(item => item.id !== id);

    localStorage.setItem('carrinho', JSON.stringify(carrinho));

    carregarCarrinho();
}