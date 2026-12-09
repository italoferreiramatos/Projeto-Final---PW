const cards = document.querySelector(".cards");

    produtos.forEach(produto => {
    const artigo = document.createElement("Article");

    const link = document.createElement("a");
    link.href = `../produto/produto.html?id=${produto.id}`;

    const imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;

    const nome = document.createElement("h4");
    nome.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.id = "PREÇO";
    preco.textContent = produto.preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    link.appendChild(imagem);
    link.appendChild(nome);
    link.appendChild(preco);

    artigo.appendChild(link);

    cards.appendChild(artigo);

});

const formulario = document.getElementById("formPesquisa");
const campoPesquisa = document.getElementById("Pesquisa");

    formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const pesquisa = campoPesquisa.value.toLowerCase().trim();

    cards.innerHTML = "";

    const resultado = produtos.filter((produto) => {
        return produto.nome.toLowerCase().includes(pesquisa);
    });

    if (resultado.length === 0) {
        cards.innerHTML = "<p>Nenhum produto encontrado.</p>";
    }
    else {
        
    resultado.forEach(produto => {
    
    const artigo = document.createElement("Article");

    const link = document.createElement("a");
    link.href = `../produto/produto.html?id=${produto.id}`;

    const imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;

    const nome = document.createElement("h4");
    nome.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.id = "PREÇO";
    preco.textContent = produto.preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    link.appendChild(imagem);
    link.appendChild(nome);
    link.appendChild(preco);

    artigo.appendChild(link);

    cards.appendChild(artigo);

});
    }

});

const BotaoRodapeEcommerce = document.querySelector('.Rodape-Carrinho');

BotaoRodapeEcommerce.addEventListener('click', () => {
    window.location.href = '../carrinho/carrinho.html';
});