const produtos = [
    {
        id: 1,
        nome: "Câmera",
        imagem: "../assets/produtos/camera.svg",
        preco: 899.90,
        marca: "Canon",
        descricao: "Câmera digital para fotografias.",
        estoque: 10
    },
    {
        id: 2,
        nome: "Console",
        imagem: "../assets/produtos/console.svg",
        preco: 2499.90,
        marca: "Sony",
        descricao: "Console para Playstation",
        estoque: 10
    },
    {
        id: 3,
        nome: "Fone",
        imagem: "../assets/produtos/fone.svg",
        preco: 199.90,
        marca: "JBL",
        descricao: "Fone de ouvido Bluetooth",
        estoque: 10
    },
    {
        id: 4,
        nome: "Monitor",
        imagem: "../assets/produtos/monitor.svg",
        preco: 1099.90,
        marca: "Brazil PC",
        descricao: "Monitor para aumentar tela",
        estoque: 10
    },
    {
        id: 5,
        nome: "Mouse",
        imagem: "../assets/produtos/mouse.svg",
        preco: 89.90,
        marca: "Logitech",
        descricao: "Mouse óptico para uso diário e atividades no computador.",
        estoque: 25
    },
    {
        id: 6,
        nome: "Notebook",
        imagem: "../assets/produtos/notebook.svg",
        preco: 3499.90,
        marca: "Dell",
        descricao: "Notebook para estudos, trabalho e entretenimento.",
        estoque: 8
    },
    {
        id: 7,
        nome: "Smartphone",
        imagem: "../assets/produtos/smartphone.svg",
        preco: 1899.90,
        marca: "Samsung",
        descricao: "Smartphone com recursos para comunicação e entretenimento.",
        estoque: 15
    },
    {
        id: 8,
        nome: "Smartwatch",
        imagem: "../assets/produtos/smartwatch.svg",
        preco: 499.90,
        marca: "Xiaomi",
        descricao: "Relógio inteligente para acompanhar atividades e notificações.",
        estoque: 12
    },
    {
        id: 9,
        nome: "Teclado",
        imagem: "../assets/produtos/teclado.svg",
        preco: 149.90,
        marca: "Redragon",
        descricao: "Teclado para digitação, estudos e jogos.",
        estoque: 20
    }
];

const parametros = new URLSearchParams(window.location.search);

const idProduto = Number(parametros.get("id"));

const produtoSelecionado = produtos.find((produto) => {
    return produto.id === idProduto;
});

const campo = document.querySelectorAll("[data-campo]");

if (produtoSelecionado) {

    campo.forEach(campo => {

        const propriedade = campo.dataset.campo;
        
        if (propriedade === "imagem") {
            campo.src = produtoSelecionado.imagem;
            campo.alt = produtoSelecionado.nome;
        }

        else if (propriedade === "total") {
            campo.textContent = "Total: " + produtoSelecionado.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
        }
        else if (propriedade === "carregando") {
            campo.textContent = "";
        }

        else if (propriedade === "preco") {
            campo.textContent = produtoSelecionado.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
        }
        
        else {
            campo.textContent = produtoSelecionado[propriedade];
        }
    });
}
else {
    document.querySelector(".card").innerHTML = 
    "<h2>Produto não encontrado!</h2>";
}


// identificar os botões de compra

const botaoCarrinho = document.getElementById("Carrinho");
const botaoFinalizar = document.getElementById("Finalizar-Compra");


// adicionar produto ao carrinho

function adicionarAoCarrinho() {
    if(!produtoSelecionado) {
        alert('Produto não encontrado!');
        return;
    }
    // recuperar carrinho salvo ou criar um novo

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Verificar se o produto já está no carrinho
    const itemExistente = carrinho.find(item => {
        return item.id === produtoSelecionado.id;
    });

    if (itemExistente){

        if(itemExistente.quantidade < produtoSelecionado.estoque){
            itemExistente.quantidade++;
        }
        else {
            alert('Estoque máximo atingido!');
            return
        }
    }
    else {
        carrinho.push({
            ...produtoSelecionado,
            quantidade: 1
        });

    }

        // Salvar carrinho atualizado

        localStorage.setItem("carrinho", JSON.stringify(carrinho));

        alert("Produto adicionado ao carrinho!");
    
}

// Eventos dos botões

botaoCarrinho.addEventListener("click", adicionarAoCarrinho);

botaoFinalizar.addEventListener("click", () => {
    adicionarAoCarrinho();

    window.location.href = "../pagamento/pagamento.html";
});

const BotaoRodapeProdutos = document.querySelector('.Rodape-Carrinho');

BotaoRodapeProdutos.addEventListener('click', () => {
    window.location.href = '../carrinho/carrinho.html';
});