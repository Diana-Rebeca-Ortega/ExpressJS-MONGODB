const express = require('express');
const mongoose = require('mongoose');
const app = express();

const URL_MONGO = "mongodb://dianaort931_db_user:PR1NC3S4@ac-mebacog-shard-00-00.wv5chen.mongodb.net:27017,ac-mebacog-shard-00-01.wv5chen.mongodb.net:27017,ac-mebacog-shard-00-02.wv5chen.mongodb.net:27017/servicios_escolares?ssl=true&replicaSet=atlas-oxeg7r-shard-0&authSource=admin&appName=Cluster0";

mongoose.connect(URL_MONGO)
    .then(() => console.log('¡Conexión exitosa a MongoDB desde Server!'))
    .catch(err => console.log('Error al conectar:', err.message));

app.use(express.json());
app.use(express.static('public'));

app.use('/alumnos', require('./routes/alumnoRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));