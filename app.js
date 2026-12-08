const api = axios.create({ baseURL: 'http://localhost:3000' });
async function get(rota) { const r = await api.get(rota); return r.data; }
async function post(rota, dados) { const r = await api.post(rota, dados); return r.data; }
async function del(rota) { const r = await api.delete(rota); return r.data; }