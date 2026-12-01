const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());

// Base de datos en memoria (se reinicia al reiniciar el servidor)
let pagos = [
  { id: 1, alumno: { nombre: 'Juan Pérez' }, clase: { nombre: 'Clase A' }, tipo: 'MENSUAL', fechaPago: '2024-01-15', estado: 'PENDIENTE' },
  { id: 2, alumno: { nombre: 'María García' }, clase: { nombre: 'Clase B' }, tipo: 'CLASE', fechaPago: '2024-01-10', estado: 'PAGADO' },
  { id: 3, alumno: { nombre: 'Carlos Rodríguez' }, clase: { nombre: 'Clase C' }, tipo: 'MENSUAL', fechaPago: '2024-01-20', estado: 'PENDIENTE' }
];

// GET /pagos - Listar todos los pagos
app.get('/pagos', (req, res) => {
  // Agregar parámetro de cache-busting simulado
  const t = req.query.t;
  const pagosCopy = pagos.map(p => ({ ...p }));
  res.json(pagosCopy);
});

// PATCH /pagos/:id - Actualizar un pago
app.patch('/pagos/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const index = pagos.findIndex(p => p.id == id);
  
  if (index === -1) {
    return res.status(404).json({ message: 'Pago no encontrado' });
  }
  
  // Fusionar los campos actualizados
  pagos[index] = { ...pagos[index], ...updates };
  
  console.log(`Pago actualizado ID ${id}:`, updates);
  res.json({ message: 'Pago actualizado correctamente', pago: pagos[index] });
});

// GET /pagos/:id - Obtener un pago específico
app.get('/pagos/:id', (req, res) => {
  const { id } = req.params;
  const pago = pagos.find(p => p.id == id);
  
  if (!pago) {
    return res.status(404).json({ message: 'Pago no encontrado' });
  }
  
  res.json(pago);
});

// Puerto
app.listen(port, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${port}`);
  console.log(`📡 Endpoints disponibles:`);
  console.log(`   GET    /pagos          - Listar pagos`);
  console.log(`   GET    /pagos/:id      - Obtener un pago`);
  console.log(`   PATCH  /pagos/:id      - Actualizar un pago`);
  console.log(``);
  console.log(`💻 El frontend debe correr en: http://localhost:3004`);
  console.log(`   (Configurado en src/service/apiRest.js)`);
});