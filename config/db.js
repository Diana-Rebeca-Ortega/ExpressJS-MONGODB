const mongoose = require('mongoose');

const conectarDB = async () => {
    try {
        await mongoose.connect(`mongodb://dianaort931_db_user:PR1NC3S4@ac-mebacog-shard-00-00.wv5chen.mongodb
    .net:27017,ac-mebacog-shard-00-01.wv5chen.mongodb.net:27017,ac-mebacog-shard-00-02.wv5chen.
    mongodb.net:27017/servicios_escolares?ssl=true&replicaSet=atlas-oxeg7r-shard-0&authSource=admin&appName=Cluster0
`); 
        console.log('Conexion exitosa a MONGO DB');
    } catch (error) {
        console.error('Error al conectar:', error);
        process.exit(1);
    }
};


module.exports = conectarDB;