async function carregarLista() {
    try {
        const resposta = await fetch("/itens");
        const itens = await resposta.json();

        const tabelaDiv = document.getElementById("tabelaItensLista");
        tabelaDiv.innerHTML = "";

        const tabela = document.createElement("table");

        // Cabeçalho
        const thead = document.createElement("thead");
        thead.innerHTML = `
            <tr>
                <th>ID</th>
                <th>Item</th>
                <th>Estoque</th>
                <th>Preço/KG</th>
                <th>Editar/Excluir</th>
            </tr>
        `;
        tabela.appendChild(thead);

        // Corpo da tabela
        const tbody = document.createElement("tbody");
        itens.forEach(item => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${item.id}</td>
                <td>${item.nome}</td>
                <td>${item.estoque}</td>
                <td>${item.precoKG}</td>
                <td>
                    <img src="./images/botaoEditar.png" alt="Editar" class="acao" onclick="editarItem(${item.id})">
                    <img src="./images/botaoExcluir.png" alt="Excluir" class="acao" onclick="excluirItem(${item.id})">
                </td>
            `;
            tbody.appendChild(tr);
        });
        tabela.appendChild(tbody);

        tabelaDiv.appendChild(tabela);

    } catch (erro) {
        console.error("Erro ao carregar tabela:", erro);
    }
}

// Carrega a lista ao abrir a página
window.addEventListener("DOMContentLoaded", carregarLista);
