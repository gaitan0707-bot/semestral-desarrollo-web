import express from 'express';
import { getProducts } from './catalogo';

const router = express.Router();

router.get('/catalogo', getProducts);

export default router;
