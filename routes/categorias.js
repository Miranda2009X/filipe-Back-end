const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../data/categorias.json');

const readData = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

// Rota simples apenas para listar (requisito da 2ª entidade)
router.get('/', (req, res) => {
    res.json(readData());
});

module.exports = router;
