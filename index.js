const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('API Funcionando!');
});

app.get('/api/mensagem', (req, res) => {
  res.json({
    mensagem: 'Minha API está funcionando!',
  });
});

app.get('/api/professor', (req, res) => {
  res.json({
    nome: 'Demétrio',
    disciplina: 'Programação',
  });
});

app.get('/api/curso', (req, res) => {
  res.json({
    curso: 'Node.js',
    cargaHoraria: 40,
  });
});

// ---  ROTA DO DESAFIO AQUI ---
app.get('/api/aluno', (req, res) => {
  res.json({
    nome: 'luiz',
    idade: 16,
    curso: 'Informática',
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
