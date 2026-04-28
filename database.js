const sqlite3 = require('sqlite3').verbose();

// cria ou abre o banco
const db = new sqlite3.Database('./banco.db');

// cria tabela se não existir
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      preco REAL NOT NULL
    )
  `);
});

module.exports = db;
