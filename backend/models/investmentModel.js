// backend/models/investmentModel.js
import mongoose from 'mongoose';

const investmentSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    type: { type: String }, // e.g., 'stock', 'mutual fund'
    amount: { type: Number, required: true },
    purchaseDate: { type: Date },
    currentValue: { type: Number },
    notes: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Investment', investmentSchema);

