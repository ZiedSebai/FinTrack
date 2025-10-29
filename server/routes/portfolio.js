import express from 'express';
import { addAsset, getAssets, deleteAsset, getPortfolioValue, streamPortfolio } from '../controllers/portfolioController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();
router.use(auth);

router.post('/', addAsset);
router.get('/', getAssets);
router.delete('/:id', deleteAsset);
router.get('/value', getPortfolioValue);
router.get('/value/stream', streamPortfolio); 
export default router;