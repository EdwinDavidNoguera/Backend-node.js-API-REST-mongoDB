//importar dotenv para manejar variables de entorno
import dotenv from 'dotenv';
dotenv.config();

//importar la clase cliente de MongoDB
import {MongoClient} from 'mongodb';
class DBClient {
    constructor() {
        //Cliente de las variables de entorno tambien se suele llamar URL
        const queryString = process.env.CLIENT || 'mongodb://localhost:27017';
        this.client = new MongoClient(queryString); //para conectar a MongoDB local
    }
    async connectDB() {
        try {
            await this.client.connect();
            this.db = this.client.db('mascotasDB'); // Nombre de la base de datos
            console.log('Conectado a la base de datos MongoDB local');
            // Conectar a una base de datos específica
        } catch (error) {
            console.error('Error al conectar a la base de datos MongoDB:', error);
        }mo
    }
}

export default new DBClient();