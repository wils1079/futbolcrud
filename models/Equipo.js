// models/Equipo.js
const mongoose = require('mongoose');

const EquipoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  pais: { type: String, default: '' },
  fundado: { type: Number },
  estadio: { type: String, default: '' },
  director_tecnico: { type: String, default: '' },
  titulos: { type: Number, default: 0 },
  crestUrl: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Equipo', EquipoSchema);
