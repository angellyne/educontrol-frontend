const API_URL = 'http://localhost:3000'; // Sem o /api, pois o seu server_mysql.js está na raiz

async function get(rota) {
    const resposta = await fetch(API_URL + rota);
    return resposta.json();
}

async function post(rota, dados) {
    await fetch(API_URL + rota, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    });
}

async function del(rota) {
    await fetch(API_URL + rota, { method: 'DELETE' });
}