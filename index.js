const express = require('express');

const app = express();

// Rota principal
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API funcionando 🚀',
    aula: 1
  });
});

// Outra rota simples
app.get('/sobre', (req, res) => {
  res.json({
    descricao: 'Primeira API com Node.js e Express',
    objetivo: 'Introdução a Web Services'
  });
});

// Subindo servidor
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
