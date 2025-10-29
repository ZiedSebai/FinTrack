import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const register = async (req,res) => {
  try {
    const { email, password, preferredCurrency } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already in use' });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash, preferredCurrency });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, email, preferredCurrency, dailyBudget: user.dailyBudget || 0 } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const login = async (req,res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, email, preferredCurrency: user.preferredCurrency, dailyBudget: user.dailyBudget || 0 } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const me = async (req,res) => {
  const user = await User.findById(req.userId).select('-password');
  res.json(user);
};

export const updateMe = async (req,res) => {
  try {
    const { dailyBudget, preferredCurrency } = req.body;
    const updates = {};
    if (typeof dailyBudget === 'number' && dailyBudget >= 0) updates.dailyBudget = dailyBudget;
    if (typeof preferredCurrency === 'string') updates.preferredCurrency = preferredCurrency;
    const user = await User.findByIdAndUpdate(req.userId, updates, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: 'Invalid update' });
  }
};