const express = require('express');
const fs = require('fs');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;
const DB_FILE = './db.json';

app.use(cors());
app.use(express.json());

const lerDados = () => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const escreverDados = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

app.get('/livros', (req, res) => {
  const livros = lerDados();
  res.status(200).json(livros);
});

app.get('/livros/:id', (req, res) => {
  const livros = lerDados();
  const livro = livros.find((l) => l.id === req.params.id);
  
  if (livro) {
    res.status(200).json(livro);
  } else {
    res.status(404).json({ mensagem: 'Livro não encontrado.' });
  }
});

app.post('/livros', (req, res) => {
  const livros = lerDados();
  const { titulo, num_paginas, isbn, editora } = req.body;

  const novoLivro = {
    id: uuidv4(),
    titulo,
    num_paginas,
    isbn,
    editora,
  };

  livros.push(novoLivro);
  escreverDados(livros);
  res.status(201).json("Livro cadastrado com sucesso!");
});

app.put('/livros/:id', (req, res) => {
  const livros = lerDados();
  const index = livros.findIndex((l) => l.id === req.params.id);

  if (index !== -1) {
    livros[index] = { ...livros[index], ...req.body };
    escreverDados(livros);
    res.status(200).json({ mensagem: 'Livro atualizado com sucesso.' });
  } else {
    res.status(404).json({ mensagem: 'Livro não encontrado para atualização.' });
  }
});

app.delete('/livros/:id', (req, res) => {
  let livros = lerDados();
  const livrosFiltrados = livros.filter((l) => l.id !== req.params.id);

  if (livros.length !== livrosFiltrados.length) {
    escreverDados(livrosFiltrados);
    res.status(200).json({ mensagem: 'Livro deletado com sucesso.' });
  } else {
    res.status(404).json({ mensagem: 'Livro não encontrado para exclusão.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor da API rodando em http://localhost:${PORT}`);
});