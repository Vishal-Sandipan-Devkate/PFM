// backend/models/budgetModel.js
import mongoose from 'mongoose';

const budgetSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String },
    startDate: { type: Date },
    endDate: { type: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Budget', budgetSchema);

