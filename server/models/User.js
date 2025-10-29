import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  preferredCurrency: { type: String, default: 'USD' },
  dailyBudget: { type: Number, default: 0 }
});

export default mongoose.model('User', userSchema);
