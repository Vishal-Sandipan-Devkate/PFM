import mongoose from "mongoose";

const expenseSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    category: {
      type: String,
      enum: [
        "Food",
        "Transportation",
        "Bills",
        "Entertainment",
        "Health",
        "Shopping",
        "Other",
      ],
      default: "Other",
    },
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
