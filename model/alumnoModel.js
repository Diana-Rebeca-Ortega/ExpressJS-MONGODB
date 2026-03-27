const mongoose = require('mongoose');

const alumnoSchema = new mongoose.Schema({
    numControl: { type: String, required: true },
    nombre: String,
    primerAp: String,
    segundoAp: String,
    fechaNac: String,
    semestre: Number,
    carrera: String
});

module.exports = mongoose.model('Alumno', alumnoSchema);