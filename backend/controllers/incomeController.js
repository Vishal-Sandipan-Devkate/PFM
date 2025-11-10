// incomeController.js
import Income from '../models/incomeModel.js';

// Add Income
export const addIncome = async (req, res) => {
  try {
    const income = await Income.create({ ...req.body, user: req.user._id });
    res.status(201).json(income);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all user incomes
export const getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user._id }).sort({ date: -1 });
    res.json(incomes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Income
export const updateIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);
    if (!income) return res.status(404).json({ message: 'Income not found' });

    if (income.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedIncome = await Income.findByIdAndUpdate(req.params.id, { ...req.body }, { new: true });
    res.json(updatedIncome);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Income
export const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);
    if (!income) return res.status(404).json({ message: 'Income not found' });

    if (income.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await income.deleteOne();
    res.json({ message: 'Income deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
