# Ecommerce 2026 – Bento Grid Design

Projeto final da disciplina de Programação Web, desenvolvido com HTML, CSS e JavaScript puros.

**Repositório:** Projeto-Final---PW

Contém uma página web de e-commerce desenvolvida como parte do projeto final da disciplina de Programação Web.

## Integrantes:

- Ítalo Ferreira Da Silva Matos
- Caio De Almeida Paiva
- Henryk Dos Santos Silva
- Lucas Ribeiro Campos
- Ezequiel Feliciano Dos Santos

## 1. Resumo do projeto

Este trabalho documenta o projeto final da disciplina de Programação Web, um e-commerce desenvolvido com HTML, CSS e JavaScript puros, e tem como objetivo explicar a aplicação da técnica de Bento Design no layout da vitrine de produtos.

O Bento Design organiza a interface em blocos modulares de tamanhos variados, criando hierarquia visual e facilitando a leitura. Como método, foram descritos o conceito e a relevância da técnica no desenvolvimento web e analisados os trechos de código do projeto responsáveis por sua implementação.

Os produtos são cadastrados em um vetor de objetos, convertidos em cards por JavaScript e dispostos em uma grade criada com CSS Grid, que passa de uma para quatro colunas em telas a partir de 768 pixels e destaca o primeiro produto em um bloco de duas colunas por duas linhas.

Como resultado, obteve-se uma vitrine responsiva, organizada e simples de manter, pois novos produtos são incluídos apenas no vetor de dados.

Conclui-se que o Bento Grid, combinado com cards gerados dinamicamente, melhora a apresentação dos produtos sem exigir bibliotecas externas.

## 2. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- CSS Grid
- LocalStorage

## 3. Organização das páginas

- `inicio/inicio.html`
- `login/login.html`
- `ecommerce/ecommerce.html`
- `produto/produto.html`
- `pagamento/pagamento.html`
- `carrinho/carrinho.html`

## 4. Funcionalidades

- Apresentação dos produtos em uma vitrine com Bento Grid.
- Geração dinâmica dos cards utilizando JavaScript.
- Pesquisa de produtos.
- Visualização dos detalhes dos produtos.
- Adição e gerenciamento de produtos no carrinho.
- Armazenamento dos dados do carrinho utilizando LocalStorage.
- Seleção de formas de pagamento.
- Simulação da finalização da compra.

## 5. Como executar o projeto

Abra o arquivo `.html` no navegador ou utilize uma extensão do VS Code chamada de `Live Server`, 
nela execute o comando: `Alt + L` + `Alt + O` no arquivo `.html` executável.
