const express = require('express');
const app = express();
const path = require('path');

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
const categoriasRouter = require('./routes/categorias');
const produtosRouter = require('./routes/produtos');

app.use('/categorias', categoriasRouter);
app.use('/produtos', produtosRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
