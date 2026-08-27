const express = require('express');
const router = express.Router();

let usuarios = [];
let proximoId = 1;

function gerarId() {
  return proximoId++;
}

// POST — Cadastrar usuário
router.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;

  if (!nome) {
    return res.status(400).json({ error: "O campo 'nome' é obrigatório." });
  }
  if (nome.length < 2) {
    return res.status(400).json({ error: "O 'nome' deve ter pelo menos 2 caracteres." });
  }
  if (!email) {
    return res.status(400).json({ error: "O campo 'email' é obrigatório." });
  }
  if (!email.includes('@') || !email.includes('.')) {
    return res.status(400).json({ error: "Formato de 'email' inválido." });
  }

  const novoUsuario = {
    id: gerarId(),
    nome: nome,
    email: email
  };

  usuarios.push(novoUsuario);
  return res.status(201).json({ data: novoUsuario });
});

// GET — Listar todos os usuários
router.get('/usuarios', (req, res) => {
  return res.status(200).json(usuarios);
});

// GET — Buscar usuário por ID
router.get('/usuarios/:id', (req, res) => {
  const idRequisitado = parseInt(req.params.id);
  const usuarioEncontrado = usuarios.find(u => u.id === idRequisitado);

  if (!usuarioEncontrado) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  return res.status(200).json(usuarioEncontrado);
});

// PUT — Atualizar usuário
router.put('/usuarios/:id', (req, res) => {
  const idRequisitado = parseInt(req.params.id);
  const { nome, email } = req.body;
  const indiceUsuario = usuarios.findIndex(u => u.id === idRequisitado);

  if (indiceUsuario === -1) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }
  if (!nome || !email) {
    return res.status(400).json({ error: 'Nome e email são obrigatórios.' });
  }

  usuarios[indiceUsuario] = {
    ...usuarios[indiceUsuario],
    nome: nome,
    email: email
  };
  return res.status(200).json(usuarios[indiceUsuario]);
});

// DELETE — Remover usuário
router.delete('/usuarios/:id', (req, res) => {
  const idRequisitado = parseInt(req.params.id);
  const indiceUsuario = usuarios.findIndex(u => u.id === idRequisitado);

  if (indiceUsuario === -1) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }

  usuarios.splice(indiceUsuario, 1);
  return res.status(204).send();
});

module.exports = router;