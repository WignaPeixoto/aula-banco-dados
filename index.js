const express = require("express");
const mysql = require("mysql2");

const app = express();
const port = 3000;

// Conexão com o MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "user",
  password: "userpassword",
  database: "conversoes_db"
});

// Conectar ao banco
db.connect((err) => {
  if (err) {
    console.error("Erro ao conectar ao banco de dados:", err);
    return;
  }

  console.log("Conectado ao banco de dados MySQL (Docker).");
});

// Endpoint para converter decimal em binário e salvar no banco
app.get("/to-binary/:decimal", (req, res) => {
  const decimal = parseInt(req.params.decimal, 10);

  if (isNaN(decimal)) {
    return res.status(400).json({
      error: "Número decimal inválido"
    });
  }

  const binary = decimal.toString(2);

  const query =
    "INSERT INTO conversoes (numero_decimal, numero_binario) VALUES (?, ?)";

  db.query(query, [decimal, binary], (err) => {
    if (err) {
      console.error("Erro ao salvar no banco de dados:", err);

      return res.status(500).json({
        error: "Erro ao salvar no banco de dados"
      });
    }

    res.json({
      decimal,
      binary
    });
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});