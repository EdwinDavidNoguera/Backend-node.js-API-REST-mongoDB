import mascotaModel from '../models/mascotasDatabase.js';

class MascotaController {
    constructor() {
        // Inicializar cualquier propiedad si es necesario
    }
    //metodo para obtener todas las mascotas
    async obtenerMascotas(req, res) {
        try {
            const data = await mascotaModel.obtenerTodasMascotas();
            if (!data) {
                return res.status(404).json({ message: 'No se encontraron mascotas' });
            }
            res.status(200).json(data);

        } catch (error) {
            res.status(500).json({ message: 'Error interno del servidor', error });
        }
    }
    //metodo para crear una nueva mascota
    async crearMascota(req, res) {
        try {
            const data = await mascotaModel.crearMascota(req.body);
            if (!data) {
                return res.status(400).json({ message: 'No se pudo crear la mascota' });
            }
            res.status(201).json({ message: 'Mascota creada correctamente', mascota: data });
        } catch (error) {
            res.status(500).json({ message: 'Error interno del servidor', error });
            console.error(error);
    }
    }
    //metodo para eliminar una mascota por id
    async eliminarMascota(req, res) {
        const id = req.params.id; //sacamos el id de los parametros de la ruta
        try {
            const data = await mascotaModel.eliminarMascota(id);
            if (data.deletedCount === 0) {
                return res.status(404).json({ message: `Mascota no encontrada con id: ${id}` });
            }
            res.status(200).json({ message: 'Mascota eliminada correctamente' });
        } catch (error) {
            res.status(500).json({ message: 'Error interno del servidor ahora', error });
            
        }
    }
    //metodo para obtener una mascota por id
    async obtenerMascotaPorId(req, res) {
        const id = req.params.id;
        try {
            const data = await mascotaModel.obtenerMascotaPorId(id);
            if (!data) {
                return res.status(404).json({ message: `Mascota no encontrada con id: ${id}` });
            }
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: 'Error interno del servidor', error });
        }
    }
    //metodo para actualizar una mascota por id
    async actualizarMascotaPorId(req, res) {
        const id = req.params.id;
        const datosActualizados = req.body;
        try {
            const data = await mascotaModel.actualizarMascotaPorId(id, datosActualizados);
            if (!data) {
                return res.status(404).json({ message: `Mascota no encontrada con id: ${id}` });
            }
            res.status(200).json({ message: 'Mascota actualizada correctamente', datosActualizados });
        } catch (error) {
            res.status(500).json({ message: 'Error interno del servidor', error });
            
        }
    }
}


export default new MascotaController();