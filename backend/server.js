const express = require('express');
const cors = require('cors');
const { pool, initDatabase } = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/comidas', async (req, res) => {
  try {
    const { nome, descricao, preco } = req.body;
    const result = await pool.query(
      'INSERT INTO comidas (nome, descricao, preco) VALUES ($1, $2, $3) RETURNING *',
      [nome, descricao, preco]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao criar comida:', error);
    res.status(500).json({ error: 'Erro ao criar comida' });
  }
});

app.get('/api/comidas', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM comidas ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Erro ao listar comidas:', error);
    res.status(500).json({ error: 'Erro ao listar comidas' });
  }
});

async function startServer() {
  try {
    await initDatabase();
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();

