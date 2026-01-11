//importat variables de entorno
import dotenv from 'dotenv';
dotenv.config();

//importar la configuracion de la base de datos
import dbClient from './config/dbClient.js';

//importing the module express
import express from 'express';
//instacia de express

//importar rutas
import mascotasRouter from './routes/mascotasRouter.js';

const app = express();

//middleware para parsear el cuerpo de las peticiones en formato JSON
app.use(express.json());

//usar las rutas
//Por lo general esto se centraliza en un archivo de rutas indexRoutes.js
app.use('/mascotas', mascotasRouter);

//levantar el servidor 
try {

    await dbClient.connectDB();
    
    const PORT = process.env.PORT || 3000; 
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
} catch (error) {
    console.error('Error al iniciar el servidor:', error);
}

