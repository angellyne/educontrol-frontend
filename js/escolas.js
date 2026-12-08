// Função simples para mostrar mensagens
function avisar(msg) {
    alert(msg); // Usando alert nativo do navegador (mais simples que toast customizado)
}

// 1. Buscar e listar escolas
function carregarEscolas() {
    fetch('http://localhost:3000/api/escolas')
    .then(res => res.json())
    .then(dados => {
        let tabela = document.querySelector('#tabela-escolas tbody');
        tabela.innerHTML = ''; // Limpa a tabela
        
        for (let i = 0; i < dados.length; i++) {
            tabela.innerHTML += `
                <tr>
                    <td>${dados[i].id_escola}</td>
                    <td>${dados[i].nome}</td>
                    <td>${dados[i].endereco}</td>
                    <td>${dados[i].cnpj}</td>
                    <td><button onclick="excluirEscola(${dados[i].id_escola})">Excluir</button></td>
                </tr>
            `;
        }
    });
}

// 2. Cadastrar escola
document.querySelector('#form-escola').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede a página de recarregar
    
    let dados = {
        nome: document.querySelector('input[name="nome"]').value,
        endereco: document.querySelector('input[name="endereco"]').value,
        cnpj: document.querySelector('input[name="cnpj"]').value,
        telefone: document.querySelector('input[name="telefone"]').value
    };

    fetch('http://localhost:3000/api/escolas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    })
    .then(res => res.json())
    .then(() => {
        avisar("Escola cadastrada!");
        carregarEscolas(); // Atualiza a tabela
    });
});

// 3. Excluir escola
function excluirEscola(id) {
    if(confirm("Tem certeza?")) {
        fetch('http://localhost:3000/api/escolas/' + id, { method: 'DELETE' })
        .then(() => carregarEscolas());
    }
}

// Roda ao abrir a página
carregarEscolas();
