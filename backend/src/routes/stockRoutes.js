import { Router } from 'express';
import { getIndianStocks, searchStocks, streamIndianStocks } from '../controllers/stockController.js';

const router = Router();

router.get('/', getIndianStocks);
router.get('/search', searchStocks);
router.get('/stream', streamIndianStocks);

export default router;
