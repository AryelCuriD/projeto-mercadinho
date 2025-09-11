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

// Abre o modal
function adicionarItem() {
    document.getElementById("modalOverlay").style.display = "flex";
}

// Fecha o modal
function fecharModal() {
    document.getElementById("modalOverlay").style.display = "none";
    document.getElementById("formAdicionar").reset(); // limpa os campos se o usuário cancelar
}

// Escuta o envio do formulário do modal
document.getElementById("formAdicionar").addEventListener("submit", async function (e) {
    e.preventDefault();

    const nome = document.getElementById("nomeItem").value;
    const estoque = document.getElementById("estoqueItem").value;
    const precoKG = document.getElementById("precoItem").value;

    if (!nome || !estoque || !precoKG) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    try {
        const resposta = await fetch("/itens", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, estoque, precoKG })
        });

        if (!resposta.ok) {
            throw new Error("Erro ao adicionar item");
        }

        const novoItem = await resposta.json();
        console.log("Item adicionado:", novoItem);

        fecharModal();   // fecha o modal
        carregarLista(); // atualiza a tabela

    } catch (erro) {
        console.error("Erro:", erro);
    }
});


// Variável para armazenar o id do item que está sendo editado
let idEditando = null;

// Função para abrir modal de editar e preencher os campos
async function editarItem(id) {
    try {
        const resposta = await fetch("/itens");
        const itens = await resposta.json();
        const item = itens.find(i => i.id === id);

        if (!item) {
            alert("Item não encontrado");
            return;
        }

        idEditando = id;

        // Preencher campos do modal editar
        document.getElementById("nomeItemEditar").value = item.nome;
        document.getElementById("estoqueItemEditar").value = item.estoque;
        document.getElementById("precoItemEditar").value = item.precoKG;

        // Abrir modal editar
        document.getElementById("modalOverlayEditar").style.display = "flex";

    } catch (erro) {
        console.error("Erro ao carregar item para edição:", erro);
    }
}

// Função para fechar modal editar e resetar formulário
function fecharModalEditar() {
    document.getElementById("modalOverlayEditar").style.display = "none";
    document.getElementById("formEditar").reset();
    idEditando = null;
}

// Evento submit do formulário editar
document.getElementById("formEditar").addEventListener("submit", async function(e) {
    e.preventDefault();

    const nome = document.getElementById("nomeItemEditar").value;
    const estoque = document.getElementById("estoqueItemEditar").value;
    const precoKG = document.getElementById("precoItemEditar").value;

    if (!nome || !estoque || !precoKG) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    try {
        const resposta = await fetch(`/itens/${idEditando}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, estoque, precoKG })
        });

        if (!resposta.ok) {
            throw new Error("Erro ao salvar alterações");
        }

        const itemAtualizado = await resposta.json();
        console.log("Item atualizado:", itemAtualizado);

        fecharModalEditar();
        carregarLista();

    } catch (erro) {
        console.error("Erro:", erro);
    }
});

let idExcluindo = null;

// Abrir modal de excluir
function excluirItem(id) {
    idExcluindo = id;
    document.getElementById("modalOverlayExcluir").style.display = "flex";
}

// Fechar modal de excluir
function fecharModalExcluir() {
    document.getElementById("modalOverlayExcluir").style.display = "none";
    idExcluindo = null;
}

// Confirmar exclusão
async function confirmarExclusao() {
    if (!idExcluindo) return;

    try {
        const resposta = await fetch(`/itens/${idExcluindo}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro ao excluir item");
        }

        console.log("Item excluído com sucesso");
        fecharModalExcluir();
        carregarLista(); // recarregar tabela
    } catch (erro) {
        console.error("Erro:", erro);
    }
}
