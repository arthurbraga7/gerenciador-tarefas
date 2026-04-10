let tarefas = [];

// Seleção de elementos
const inputTarefa  = document.getElementById("item1");
const mensagem     = document.getElementById("mensagem");
const quantidade   = document.getElementById("quantidade");
const listaTarefas = document.getElementById("lista");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnLimpar    = document.getElementById("btnLimpar");

// Atualizar tela
function atualizarTela() {
    listaTarefas.innerHTML = "";
    quantidade.textContent = `Quantidade de tarefas: ${tarefas.length}`;

    if (tarefas.length === 0) {
        listaTarefas.innerHTML = `<p class="sem-tarefas">Nenhuma tarefa adicionada ainda...</p>`;
        return;
    }

    tarefas.forEach((tarefa, indice) => {
        const item = document.createElement("div");
        item.className = "tarefa-item";
        item.innerHTML = `
            <span>${indice + 1}. ${tarefa}</span>
            <div>
                <button onclick="editarTarefa(${indice})" class="btn-editar">Editar</button>
                <button onclick="removerTarefa(${indice})" class="btn-remover">Remover</button>
            </div>
        `;
        listaTarefas.appendChild(item);
    });
}

// Adicionar tarefa
function adicionarTarefa() {
    const texto = inputTarefa.value.trim();

    if (texto === "") {
        mensagem.textContent = " Digite uma tarefa válida!";
        inputTarefa.focus();
        return;
    }

    // Impedir itens duplicados 
    if (tarefas.some(t => t.toLowerCase() === texto.toLowerCase())) {
        mensagem.textContent = " Esta tarefa já existe na lista!";
        inputTarefa.focus();
        return;
    }

    tarefas.push(texto);
    mensagem.textContent = " Tarefa adicionada com sucesso!";

    inputTarefa.value = "";
    inputTarefa.focus();
    atualizarTela();
}

// Remover tarefa
function removerTarefa(indice) {
    tarefas.splice(indice, 1);
    mensagem.textContent = " Tarefa removida com sucesso!";
    atualizarTela();
}

// Editar tarefa
function editarTarefa(indice) {
    const novoTexto = prompt("Editar tarefa:", tarefas[indice]);
    
    if (novoTexto !== null) {
        const textoLimpo = novoTexto.trim();
        
        if (textoLimpo === "") {
            alert("A tarefa não pode ficar vazia!");
            return;
        }
        
        // Verifica duplicado ao editar
        if (tarefas.some((t, i) => i !== indice && t.toLowerCase() === textoLimpo.toLowerCase())) {
            alert("Já existe uma tarefa com este nome!");
            return;
        }

        tarefas[indice] = textoLimpo;
        mensagem.textContent = " Tarefa editada com sucesso!";
        atualizarTela();
    }
}

// Limpar toda a lista
function limparLista() {
    if (tarefas.length === 0) return;
    
    if (confirm("Tem certeza que deseja limpar TODAS as tarefas?")) {
        tarefas = [];
        mensagem.textContent = "🗑️ Lista limpa com sucesso!";
        atualizarTela();
    }
}

// Eventos
btnAdicionar.addEventListener("click", adicionarTarefa);

inputTarefa.addEventListener("keypress", (e) => {
    if (e.key === "Enter") adicionarTarefa();
});

btnLimpar.addEventListener("click", limparLista);


atualizarTela();