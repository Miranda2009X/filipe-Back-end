const api = '/produtos';

async function listar() {
    const res = await fetch(api);
    const dados = await res.json();
    const lista = document.getElementById('lista');
    lista.innerHTML = dados.map(p => `
        <li>
            ${p.nome} - R$ ${p.preco} 
            <button onclick="remover(${p.id})">Deletar</button>
        </li>
    `).join('');
}

async function salvar() {
    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;
    const categoriaId = document.getElementById('catId').value;

    const res = await fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, preco, categoriaId })
    });

    if (res.ok) {
        alert("Sucesso!");
        listar();
    } else {
        alert("Erro ao salvar");
    }
}

async function remover(id) {
    await fetch(`${api}/${id}`, { method: 'DELETE' });
    listar();
}

listar();
