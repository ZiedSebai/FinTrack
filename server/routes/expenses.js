import express from 'express';
import { addExpense, getExpenses, getMonthlyExpenses, getDailyExpenses } from '../controllers/expenseController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();
router.use(auth);

router.post('/', addExpense);
router.get('/', getExpenses);
router.get('/monthly', getMonthlyExpenses);
router.get('/daily', getDailyExpenses);

export default router;