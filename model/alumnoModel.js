const mongoose = require('mongoose');

const AlumnoSchema = new mongoose.Schema({
    numControl: { type: String, required: true, unique: true },
    nombre: { type: String, required: true },
    primerAp: { type: String, required: true },
    segundoAp: { type: String },
    fechaNac: { type: String },
    semestre: { type: String },
    carrera: { type: String }
});

module.exports = mongoose.model('Alumno', AlumnoSchema);