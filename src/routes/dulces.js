import { Router } from 'express';
import { getAll, getById, create, update, remove, getResumen } from '../controllers/dulceController.js';

const router = Router();

router.get('/resumen', getResumen);
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

export default router;
