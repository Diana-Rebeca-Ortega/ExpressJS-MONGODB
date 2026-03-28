const mongoose = require('mongoose');

const conectarDB = async () => {
    try {
        const url = process.env.MONGO_URI;         
        await mongoose.connect(url);         
        console.log('Conexion exitosa a MONGO DB');
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = conectarDB;