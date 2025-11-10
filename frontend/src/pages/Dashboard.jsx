import React, { useState, useEffect } from "react";
import API from "../api/api";
import AddTransactionModal from "../components/AddTransactionModel";
import "./Dashboard.css";

const Dashboard = () => {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("income");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const [incomeRes, expenseRes] = await Promise.all([
        API.get("/income"),
        API.get("/expense"),
      ]);
      setIncomes(incomeRes.data);
      setExpenses(expenseRes.data);
      const totalIncome = incomeRes.data.reduce((a, i) => a + i.amount, 0);
      const totalExpense = expenseRes.data.reduce((a, e) => a + e.amount, 0);
      setBalance(totalIncome - totalExpense);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = async (data) => {
    try {
      const res = await API.post(`/${modalType}`, data);
      if (modalType === "income") setIncomes([res.data, ...incomes]);
      else setExpenses([res.data, ...expenses]);
      setBalance(
        modalType === "income"
          ? balance + data.amount
          : balance - data.amount
      );
    } catch (err) {
      console.error(err);
      alert("Failed to add transaction");
    }
  };

  const handleDelete = async (type, id, amount) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/${type}/${id}`);
      if (type === "income") setIncomes(incomes.filter((i) => i._id !== id));
      else setExpenses(expenses.filter((e) => e._id !== id));
      setBalance(type === "income" ? balance - amount : balance + amount);
    } catch (err) {
      console.error(err);
      alert("Failed to delete transaction");
    }
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="dashboard-summary">
        <div>
          <h3>Total Income</h3>
          <p>{formatCurrency(incomes.reduce((a, i) => a + i.amount, 0))}</p>
        </div>
        <div>
          <h3>Total Expense</h3>
          <p>{formatCurrency(expenses.reduce((a, e) => a + e.amount, 0))}</p>
        </div>
        <div>
          <h3>Balance</h3>
          <p>{formatCurrency(balance)}</p>
        </div>
      </div>

      <div className="dashboard-actions">
        <button onClick={() => { setModalType("income"); setShowModal(true); }}>Add Income</button>
        <button onClick={() => { setModalType("expense"); setShowModal(true); }}>Add Expense</button>
      </div>

      <div className="dashboard-list">
        <h2>Incomes</h2>
        <ul>
          {incomes.map((i) => (
            <li key={i._id}>
              {i.source} - {formatCurrency(i.amount)} 
              <button onClick={() => handleDelete("income", i._id, i.amount)}>Delete</button>
            </li>
          ))}
        </ul>

        <h2>Expenses</h2>
        <ul>
          {expenses.map((e) => (
            <li key={e._id}>
              {e.title} - {formatCurrency(e.amount)} 
              <button onClick={() => handleDelete("expense", e._id, e.amount)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      {showModal && (
        <AddTransactionModal
          type={modalType}
          onSubmit={handleAddTransaction}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
