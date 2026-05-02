import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

let moods = [];
let id = 1;

// ROTA PRINCIPAL
app.get('/', (req, res) => {
  res.send("API Mood Journal rodando 🚀");
});

// CREATE
app.post('/moods', (req, res) => {
  const { humor, nota, descricao } = req.body;

  if (!humor || nota === undefined) {
    return res.status(400).json({
      erro: "Campos obrigatórios: humor e nota"
    });
  }

  const novoMood = {
    id: id++,
    humor,
    nota,
    descricao,
    data: new Date()
  };

  moods.push(novoMood);

  res.status(201).json(novoMood);
});

// READ
app.get('/moods', (req, res) => {
  res.json(moods);
});

// READ por ID
app.get('/moods/:id', (req, res) => {
  const mood = moods.find(m => m.id == req.params.id);

  if (!mood) {
    return res.status(404).json({ erro: "Não encontrado" });
  }

  res.json(mood);
});

// UPDATE
app.put('/moods/:id', (req, res) => {
  const mood = moods.find(m => m.id == req.params.id);

  if (!mood) {
    return res.status(404).json({ erro: "Não encontrado" });
  }

  const { humor, nota, descricao } = req.body;

  mood.humor = humor ?? mood.humor;
  mood.nota = nota ?? mood.nota;
  mood.descricao = descricao ?? mood.descricao;

  res.json(mood);
});

// DELETE
app.delete('/moods/:id', (req, res) => {
  moods = moods.filter(m => m.id != req.params.id);

  res.json({ mensagem: "Removido com sucesso" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});