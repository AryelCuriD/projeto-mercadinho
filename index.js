const express = require('express');
const app = express();
const path = require('path');

let listaItens = [
    { id: 1, nome: "arroz", estoque: "40kg", precoKG: "30R$" },
    { id: 2, nome: "batata", estoque: "30kg", precoKG: "20R$" },
    { id: 3, nome: "feijão", estoque: "25kg", precoKG: "15R$" },
    { id: 4, nome: "macarrão", estoque: "50kg", precoKG: "10R$" },
    { id: 5, nome: "óleo", estoque: "60L", precoKG: "8R$" },
    { id: 6, nome: "açúcar", estoque: "35kg", precoKG: "12R$" },
    { id: 7, nome: "sal", estoque: "20kg", precoKG: "5R$" },
    { id: 8, nome: "café", estoque: "15kg", precoKG: "25R$" },
    { id: 9, nome: "leite", estoque: "40L", precoKG: "6R$" },
    { id: 10, nome: "farinha", estoque: "45kg", precoKG: "7R$" }
];
app.use(express.static(path.join(__dirname, 'src')))
app.use(express.json());


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

app.get("/itens", async (req,res) => {
    res.send(listaItens);
});

app.listen(8080, () => {
    console.log("Servidor iniciado na porta 8080: http://localhost:8080");
});