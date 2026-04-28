const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../data/produtos.json');

// Função auxiliar para ler JSON
const readData = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
// Função auxiliar para escrever JSON
const writeData = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

// GET - Listar todos
router.get('/', (req, res) => {
    res.json(readData());
});

// POST - Criar
router.post('/', (req, res) => {
    const { nome, preco, categoriaId } = req.body;
    if (!nome || !preco || !categoriaId) {
        return res.status(400).json({ erro: "Campos obrigatórios: nome, preco, categoriaId" });
    }
    const produtos = readData();
    const novo = { id: Date.now(), nome, preco, categoriaId };
    produtos.push(novo);
    writeData(produtos);
    res.status(201).json(novo);
});

// DELETE - Remover
router.delete('/:id', (req, res) => {
    const produtos = readData();
    const index = produtos.findIndex(p => p.id == req.params.id);
    if (index === -1) return res.status(404).json({ erro: "Não encontrado" });
    
    produtos.splice(index, 1);
    writeData(produtos);
    res.status(204).send();
});

module.exports = router;
