import React, { useState } from "react";
import "./IncomeList.css";

const ExpenseList = ({ expenses, onDelete }) => {
  const [deletingId, setDeletingId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(null);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } finally {
      setDeletingId(null);
      setShowConfirm(null);
    }
  };

  const confirmDelete = (id) => {
    setShowConfirm(id);
  };

  const cancelDelete = () => {
    setShowConfirm(null);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      });
    }
  };

  const getTotalExpense = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      food: '���',
      transport: '���',
      shopping: '���️',
      entertainment: '���',
      bills: '���',
      health: '���',
      education: '���',
      other: '���'
    };
    return icons[category?.toLowerCase()] || '���';
  };

  if (!expenses || expenses.length === 0) {
    return (
      <div className="transaction-section expense-section">
        <div className="section-header">
          <h3 className="section-title">
            <span className="section-icon">���</span>
            Expense History
          </h3>
          <div className="total-badge expense-badge">
            {formatCurrency(0)}
          </div>
        </div>
        <div className="empty-state">
          <div className="empty-icon">���</div>
          <p className="empty-message">No expense records yet</p>
          <p className="empty-hint">Add your first expense to start tracking</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-section expense-section">
      <div className="section-header">
        <h3 className="section-title">
          <span className="section-icon">���</span>
          Expense History
        </h3>
        <div className="total-badge expense-badge">
          Total: {formatCurrency(getTotalExpense())}
        </div>
      </div>

      <div className="transaction-stats">
        <div className="stat-item expense-stat">
          <span className="stat-label">Entries</span>
          <span className="stat-value">{expenses.length}</span>
        </div>
        <div className="stat-item expense-stat">
          <span className="stat-label">Average</span>
          <span className="stat-value">
            {formatCurrency(getTotalExpense() / expenses.length)}
          </span>
        </div>
      </div>

      <ul className="transaction-list">
        {expenses.map((exp) => (
          <li 
            key={exp._id} 
            className={`transaction-item expense-item ${deletingId === exp._id ? 'deleting' : ''}`}
          >
            <div className="transaction-info">
              <div className="transaction-icon-wrapper expense-icon">
                {exp.category ? getCategoryIcon(exp.category) : '���'}
              </div>
              <div className="transaction-details">
                <h4 className="transaction-source">{exp.title}</h4>
                {exp.category && (
                  <span className="transaction-category">
                    {exp.category}
                  </span>
                )}
                <span className="transaction-date">
                  <span className="date-icon">���</span>
                  {formatDate(exp.date)}
                </span>
                {exp.description && (
                  <p className="transaction-description">{exp.description}</p>
                )}
              </div>
            </div>

            <div className="transaction-actions">
              <span className="transaction-amount expense-amount">
                {formatCurrency(exp.amount)}
              </span>
              
              {showConfirm === exp._id ? (
                <div className="delete-confirm">
                  <button 
                    onClick={() => handleDelete(exp._id)} 
                    className="btn-confirm"
                    disabled={deletingId === exp._id}
                    title="Confirm delete"
                  >
                    {deletingId === exp._id ? '...' : '✓'}
                  </button>
                  <button 
                    onClick={cancelDelete} 
                    className="btn-cancel"
                    disabled={deletingId === exp._id}
                    title="Cancel"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => confirmDelete(exp._id)} 
                  className="btn-delete"
                  title="Delete expense"
                  disabled={deletingId === exp._id}
                >
                  ���️
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;
