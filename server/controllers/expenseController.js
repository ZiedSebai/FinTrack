import Expense from '../models/Expense.js';

export const addExpense = async (req,res) => {
  const { amount, category, note } = req.body;
  const expense = await Expense.create({ user: req.userId, amount, category, note });
  res.status(201).json(expense);
};

export const getExpenses = async (req,res) => {
  const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });
  res.json(expenses);
};

export const getMonthlyExpenses = async (req,res) => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const expenses = await Expense.find({ user: req.userId, date: { $gte: start } });
  const total = expenses.reduce((sum,e)=>sum+e.amount,0);
  res.json({ total, expenses });
};

export const getDailyExpenses = async (req,res) => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const expenses = await Expense.find({ user: req.userId, date: { $gte: start, $lt: end } }).sort({ date: -1 });
  const total = expenses.reduce((sum,e)=>sum+e.amount,0);
  res.json({ total, expenses });
};