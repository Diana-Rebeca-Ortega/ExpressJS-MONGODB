const express = require('express');
const conectarDB = require('./config/db');
const app = express();

conectarDB();

app.use(express.json());
app.use(express.static('public'));

app.use('/alumnos', require('./routes/alumnoRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
