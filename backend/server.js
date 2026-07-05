/**
 * server.js
 * ------------------------------------------------------------------
 * Punto de entrada del backend de BARBIERE 11.
 * Configura Express, los middlewares globales, sirve el frontend
 * estatico y monta las rutas del modulo de Clientes.
 * ------------------------------------------------------------------
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const clienteRoutes = require('./routes/clienteRoutes');

const app = express();
const PUERTO = process.env.PORT || 3000;

// ----------------------- Middlewares -----------------------
app.use(cors());               // Permite peticiones desde el frontend
app.use(express.json());       // Parsea el body de las peticiones en formato JSON

// Sirve los archivos estaticos del frontend (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ------------------------- Rutas -----------------------------
app.use('/api/clientes', clienteRoutes);

// Ruta de verificacion de estado de la API
app.get('/api/estado', (req, res) => {
    res.json({ ok: true, mensaje: 'API de BARBIERE 11 funcionando correctamente.' });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({ ok: false, mensaje: 'Recurso no encontrado.' });
});

// ------------------------- Inicio ------------------------------
app.listen(PUERTO, () => {
    console.log(`Servidor BARBIERE 11 escuchando en http://localhost:${PUERTO}`);
});
