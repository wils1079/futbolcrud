// routes/equipos.js
const express = require('express');
const router = express.Router();
const Equipo = require('../models/Equipo');

// Listar todos
router.get('/', async (req, res, next) => {
  try {
    const equipos = await Equipo.find().sort({ nombre: 1 });
    res.json(equipos);
  } catch (err) {
    next(err);
  }
});

// Crear nuevo
router.post('/', async (req, res, next) => {
  try {
    const data = req.body;
    const equipo = new Equipo(data);
    await equipo.save();
    res.status(201).json(equipo);
  } catch (err) {
    next(err);
  }
});

// Obtener por id
router.get('/:id', async (req, res, next) => {
  try {
    const equipo = await Equipo.findById(req.params.id);
    if (!equipo) return res.status(404).json({ message: 'Equipo no encontrado' });
    res.json(equipo);
  } catch (err) {
    next(err);
  }
});

// Actualizar
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await Equipo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Equipo no encontrado' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// Eliminar
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Equipo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Equipo no encontrado' });
    res.json({ message: 'Equipo eliminado' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
