import dbClient from "../config/dbClient.js";
import { ObjectId } from "mongodb";

class MascotasDatabase {
    //metodo para obtener todas las mascotas usando return await
    async obtenerTodasMascotas() {
        return await dbClient.db
        .collection('mascotas')
        .find({})//filtrar según criterio si hay mas coleciones
        .toArray();
    }
    //metodo para crear una nueva mascota
    async crearMascota(mascota) {
        //definir la coleccion
        const mascotasCollection = dbClient.db.collection('mascotas');
        //insertar la mascota en la coleccion
        await mascotasCollection.insertOne(mascota);
        return mascota;
    }
    //metodo para eliminar una mascota por id
    async eliminarMascota(id) {
        const mascotasCollection = dbClient.db.collection('mascotas');
        const result = await mascotasCollection.deleteOne({ _id: new ObjectId(id) });
        return result;
    }
    //metodo para obtener una mascota por id con return await
    async obtenerMascotaPorId(id) {
        // Validar formato del ObjectId ANTES de usarlo
        if (!ObjectId.isValid(id)) {
            return null; 
        }
        return await dbClient.db
        .collection('mascotas')
        .findOne({ _id: new ObjectId(id) });
    }
    //metodo para actualizar una mascota por id usando constantes
    async actualizarMascotaPorId(id, datosActualizados) {
        // Validar formato del ObjectId ANTES de usarlo
        if (!ObjectId.isValid(id)) {
            return null; 
        }
        const mascotasCollection = dbClient.db.collection('mascotas');
        const result = await mascotasCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: datosActualizados }
        );
        //validando que algun atributo haya sido modificado
        if (result.matchedCount === 0) {
            return null; 
        }
        
        return result;
    }
}

export default new MascotasDatabase();