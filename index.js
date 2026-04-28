const express = require('express');

const app = express();
app.use(express.json());

// "Banco de dados" em memória
let produtos = [
  { id: 1, nome: 'Notebook', preco: 3000 },
  { id: 2, nome: 'Mouse', preco: 50 }
];

let proximoId = 3;

// Rota inicial
app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API funcionando 🚀',
    versao: '1.0'
  });
});


// =========================
// GET - listar produtos
// =========================
app.get('/produtos', (req, res) => {
  res.status(200).json(produtos);
});


// =========================
// GET - buscar por ID
// =========================
app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({
      erro: 'Produto não encontrado'
    });
  }

  res.status(200).json(produto);
});


// =========================
// POST - criar produto
// =========================
app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body;

  // validação
  if (!nome || preco === undefined) {
    return res.status(400).json({
      erro: 'Nome e preço são obrigatórios'
    });
  }

  const novoProduto = {
    id: proximoId++,
    nome,
    preco
  };

  produtos.push(novoProduto);

  res.status(201).json(novoProduto);
});


// =========================
// PUT - atualizar produto
// =========================
app.put('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, preco } = req.body;

  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({
      erro: 'Produto não encontrado'
    });
  }

  // atualização parcial
  if (nome !== undefined) produto.nome = nome;
  if (preco !== undefined) produto.preco = preco;

  res.status(200).json(produto);
});


// =========================
// DELETE - remover produto
// =========================
app.delete('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      erro: 'Produto não encontrado'
    });
  }

  produtos.splice(index, 1);

  res.status(200).json({
    mensagem: 'Produto removido com sucesso'
  });
});


// =========================
// Rota para simular erro
// =========================
app.get('/erro', (req, res) => {
  res.status(500).json({
    erro: 'Erro interno do servidor'
  });
});


// =========================
// Servidor
// =========================
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
