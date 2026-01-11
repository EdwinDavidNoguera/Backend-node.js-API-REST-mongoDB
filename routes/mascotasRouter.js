import expres from 'express';
import {Router} from 'express';
import mascotaController from '../controllers/mascotasController.js';
const router = Router();

//Rutas obtener todas las mascotas
router.get('/', mascotaController.obtenerMascotas);
//crear una nueva mascota
router.post('/', mascotaController.crearMascota);
//eliminar una mascota por id
router.delete('/:id', mascotaController.eliminarMascota);
//obtener una mascota por id
router.get('/:id', mascotaController.obtenerMascotaPorId);
//actualizar una mascota por id
router.put('/:id', mascotaController.actualizarMascotaPorId);

export default router;