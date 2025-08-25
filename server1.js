const express = require('express');
const app = express();
const port = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Dados simulados (como se fosse um banco de dados)
let maquinas = [
  { id: 1, maquina: 'abc', temperatura: '100', umidade: '90%', pressao: '150' },
  { id: 2, maquina: 'abd', temperatura: 103, umidade: '88%', pressao: 152 },
  { id: 3, maquina: 'abc', temperatura: 99, umidade: '92%', pressao: 148 },
  { id: 4, maquina: 'abd', temperatura: 105, umidade: '89%', pressao: 155 },
  { id: 5, maquina: 'abc', temperatura: 110, umidade: '85%', pressao: 160 },
  { id: 6, maquina: 'abd', temperatura: 96, umidade: '95%', pressao: 145 },
  { id: 7, maquina: 'abc', temperatura: 102, umidade: '91%', pressao: 153 },
  { id: 8, maquina: 'abd', temperatura: 108, umidade: '87%', pressao: 158 },
  { id: 9, maquina: 'abc', temperatura: 98, umidade: '93%', pressao: 149 },
  { id: 10, maquina: 'abd', temperatura: 101, umidade: '90%', pressao: 151 },
  { id: 11, maquina: 'abc', temperatura: 106, umidade: '86%', pressao: 156 },
  { id: 12, maquina: 'abd', temperatura: 97, umidade: '94%', pressao: 147 },
  { id: 13, maquina: 'abc', temperatura: 104, umidade: '88%', pressao: 154 },
  { id: 14, maquina: 'abd', temperatura: 109, umidade: '84%', pressao: 159 },
  { id: 15, maquina: 'abc', temperatura: 95, umidade: '96%', pressao: 146 },
  { id: 16, maquina: 'abd', temperatura: 100, umidade: '92%', pressao: 150 },
  { id: 17, maquina: 'abc', temperatura: 107, umidade: '85%', pressao: 157 },
  { id: 18, maquina: 'abd', temperatura: 103, umidade: '89%', pressao: 152 },
  { id: 19, maquina: 'abc', temperatura: 99, umidade: '91%', pressao: 148 },
  { id: 20, maquina: 'abd', temperatura: 105, umidade: '87%', pressao: 155 },
  { id: 21, maquina: 'abc', temperatura: 111, umidade: '83%', pressao: 161 },
  { id: 22, maquina: 'abd', temperatura: 94, umidade: '97%', pressao: 144 },
  { id: 23, maquina: 'abc', temperatura: 103, umidade: '90%', pressao: 153 },
  { id: 24, maquina: 'abd', temperatura: 108, umidade: '86%', pressao: 158 },
  { id: 25, maquina: 'abc', temperatura: 98, umidade: '94%', pressao: 149 },
  { id: 26, maquina: 'abd', temperatura: 101, umidade: '91%', pressao: 151 },
  { id: 27, maquina: 'abc', temperatura: 106, umidade: '88%', pressao: 156 },
  { id: 28, maquina: 'abd', temperatura: 97, umidade: '95%', pressao: 147 },
  { id: 29, maquina: 'abc', temperatura: 104, umidade: '89%', pressao: 154 },
  { id: 30, maquina: 'abd', temperatura: 109, umidade: '85%', pressao: 159 },
  { id: 31, maquina: 'abc', temperatura: 96, umidade: '96%', pressao: 146 },
  { id: 32, maquina: 'abd', temperatura: 100, umidade: '93%', pressao: 150 },
  { id: 33, maquina: 'abc', temperatura: 107, umidade: '87%', pressao: 157 },
  { id: 34, maquina: 'abd', temperatura: 102, umidade: '90%', pressao: 152 },
  { id: 35, maquina: 'abc', temperatura: 99, umidade: '92%', pressao: 148 },
  { id: 36, maquina: 'abd', temperatura: 105, umidade: '88%', pressao: 155 },
  { id: 37, maquina: 'abc', temperatura: 112, umidade: '82%', pressao: 162 },
  { id: 38, maquina: 'abd', temperatura: 93, umidade: '98%', pressao: 143 },
  { id: 39, maquina: 'abc', temperatura: 103, umidade: '91%', pressao: 153 },
  { id: 40, maquina: 'abd', temperatura: 108, umidade: '87%', pressao: 158 },
  { id: 41, maquina: 'abc', temperatura: 98, umidade: '95%', pressao: 149 },
  { id: 42, maquina: 'abd', temperatura: 101, umidade: '92%', pressao: 151 },
  { id: 43, maquina: 'abc', temperatura: 106, umidade: '89%', pressao: 156 },
  { id: 44, maquina: 'abd', temperatura: 97, umidade: '96%', pressao: 147 },
  { id: 45, maquina: 'abc', temperatura: 104, umidade: '90%', pressao: 154 },
  { id: 46, maquina: 'abd', temperatura: 109, umidade: '86%', pressao: 159 },
  { id: 47, maquina: 'abc', temperatura: 96, umidade: '97%', pressao: 146 },
  { id: 48, maquina: 'abd', temperatura: 100, umidade: '94%', pressao: 150 },
  { id: 49, maquina: 'abc', temperatura: 107, umidade: '88%', pressao: 157 },
  { id: 50, maquina: 'abd', temperatura: 102, umidade: '91%', pressao: 152 }
];

// Rota GET - listar todas as maquinas
app.get('/maquinas', (req, res) => {
  res.json(maquinas);
});

// Rota GET - buscar maquina por ID
app.get('/maquinas/:id', (req, res) => {
  const maquina = maquinas.find(u => u.id == req.params.id);
  maquina ? res.json(maquina) : res.status(404).json({ erro: 'maquina não encontrada' });
});

// Rota POST - adicionar novo usuário
app.post('/maquinas', (req, res) => {
  const novaMaquina = {
    id: maquinas.length + 1,
    maquina: req.body.maquina,
    temperatura: req.body.temperatura,
    umidade: req.body.umidade,
    pressao: req.body.pressao
  };
  maquinas.push(novaMaquina);
  res.status(201).json(novaMaquina);
});

// Rota DELETE - remover usuário por ID
app.delete('/maquinas/:id', (req, res) => {
  maquinas = maquinas.filter(u => u.id != req.params.id);
  res.json({ mensagem: 'Maquina removida com sucesso' });
});

// Iniciando o servidor
app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});

