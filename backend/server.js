const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let choferes = []; // DB en memoria

// API CRUD
app.get('/choferes', (req, res) => res.json(choferes));
app.post('/choferes', (req, res) => {
  const chofer = req.body;
  if (choferes.find(c => c.dni === chofer.dni)) return res.status(400).json({ error: 'DNI ya registrado' });
  choferes.push(chofer);
  res.json(choferes);
});
app.put('/choferes/:dni', (req, res) => {
  const index = choferes.findIndex(c => c.dni === req.params.dni);
  if (index === -1) return res.status(404).json({ error: 'Chofer no encontrado' });
  choferes[index] = { ...choferes[index], ...req.body };
  res.json(choferes);
});
app.delete('/choferes/:dni', (req, res) => {
  choferes = choferes.filter(c => c.dni !== req.params.dni);
  res.json(choferes);
});




// Servir archivos estáticos
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Cualquier otra ruta que no sea API, devuelve index.html
app.use((req, res, next) => {
  if (!req.path.startsWith('/choferes')) {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  } else {
    next();
  }
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor funcionando en http://localhost:${PORT}`));
