const express = require('express');
const rotasUsuarios = require('./usuarios.js');

const app = express();
const porta = 3000;

app.use(express.json());
app.use('/', rotasUsuarios);

app.listen(porta, () => {
  console.log(`Servidor rodando na porta ${porta}`);
});