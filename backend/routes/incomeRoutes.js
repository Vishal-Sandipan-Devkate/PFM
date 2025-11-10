import express from "express";
import {
  addIncome,
  getIncomes,
  deleteIncome,
  updateIncome,
} from "../controllers/incomeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(protect, getIncomes)
  .post(protect, addIncome);

router.route("/:id")
  .put(protect, updateIncome)
  .delete(protect, deleteIncome);

export default router;
