const express = require('express');
const path = require('path');
const app = express();


// Dados em memória

let listaItens = [
    { id: 1, nome: "arroz", estoque: "40kg", precoKG: "R$30" },
    { id: 2, nome: "batata", estoque: "30kg", precoKG: "R$20" },
    { id: 3, nome: "feijão", estoque: "25kg", precoKG: "R$15" },
    { id: 4, nome: "macarrão", estoque: "50kg", precoKG: "R$10" },
    { id: 5, nome: "óleo", estoque: "60L", precoKG: "R$8" },
    { id: 6, nome: "açúcar", estoque: "35kg", precoKG: "R$12" },
    { id: 7, nome: "sal", estoque: "20kg", precoKG: "R$5" },
    { id: 8, nome: "café", estoque: "15kg", precoKG: "R$25" },
    { id: 9, nome: "leite", estoque: "40L", precoKG: "R$6" },
    { id: 10, nome: "farinha", estoque: "45kg", precoKG: "R$7" }
];


// Middlewares

app.use(express.static(path.join(__dirname, 'src')));
app.use(express.json());


// Rotas principais

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
});



// API - CRUD Itens

// Listar todos os itens
app.get("/itens", (req, res) => {
    res.send(listaItens);
});

// Adicionar item
app.post("/itens", (req, res) => {
    const { nome, estoque, precoKG } = req.body;

    if (!nome || !estoque || !precoKG) {
        return res.status(400).send({ erro: "Todos os campos são obrigatórios" });
    }

    const novoItem = {
        id: listaItens.length ? listaItens[listaItens.length - 1].id + 1 : 1,
        nome,
        estoque,
        precoKG
    };

    listaItens.push(novoItem);
    res.status(201).send(novoItem);
});

// Atualizar item
app.put("/itens/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, estoque, precoKG } = req.body;

    if (!nome || !estoque || !precoKG) {
        return res.status(400).send({ erro: "Todos os campos são obrigatórios" });
    }

    const index = listaItens.findIndex(item => item.id === id);
    if (index === -1) {
        return res.status(404).send({ erro: "Item não encontrado" });
    }

    listaItens[index] = { id, nome, estoque, precoKG };
    res.send(listaItens[index]);
});

// Deletar item
app.delete("/itens/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = listaItens.findIndex(item => item.id === id);
    if (index === -1) {
        return res.status(404).send({ erro: "Item não encontrado" });
    }

    const itemRemovido = listaItens.splice(index, 1)[0];
    res.send({ mensagem: "Item removido com sucesso", item: itemRemovido });
});


// Inicialização do servidor

app.listen(8080, () => {
    console.log("Servidor iniciado na porta 8080: http://localhost:8080");
});
