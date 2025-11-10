import React, { useState } from "react";
import "./IncomeList.css";

const IncomeList = ({ incomes, onDelete }) => {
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

  const getTotalIncome = () => {
    return incomes.reduce((total, income) => total + income.amount, 0);
  };

  if (!incomes || incomes.length === 0) {
    return (
      <div className="transaction-section income-section">
        <div className="section-header">
          <h3 className="section-title">
            <span className="section-icon">���</span>
            Income History
          </h3>
          <div className="total-badge income-badge">
            {formatCurrency(0)}
          </div>
        </div>
        <div className="empty-state">
          <div className="empty-icon">���</div>
          <p className="empty-message">No income records yet</p>
          <p className="empty-hint">Add your first income to start tracking</p>
        </div>
      </div>
    );
  }

  return (
    <div className="transaction-section income-section">
      <div className="section-header">
        <h3 className="section-title">
          <span className="section-icon">���</span>
          Income History
        </h3>
        <div className="total-badge income-badge">
          Total: {formatCurrency(getTotalIncome())}
        </div>
      </div>

      <div className="transaction-stats">
        <div className="stat-item">
          <span className="stat-label">Entries</span>
          <span className="stat-value">{incomes.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Average</span>
          <span className="stat-value">
            {formatCurrency(getTotalIncome() / incomes.length)}
          </span>
        </div>
      </div>

      <ul className="transaction-list">
        {incomes.map((inc) => (
          <li 
            key={inc._id} 
            className={`transaction-item income-item ${deletingId === inc._id ? 'deleting' : ''}`}
          >
            <div className="transaction-info">
              <div className="transaction-icon-wrapper income-icon">
                ���
              </div>
              <div className="transaction-details">
                <h4 className="transaction-source">{inc.source}</h4>
                <span className="transaction-date">
                  <span className="date-icon">���</span>
                  {formatDate(inc.date)}
                </span>
                {inc.description && (
                  <p className="transaction-description">{inc.description}</p>
                )}
              </div>
            </div>

            <div className="transaction-actions">
              <span className="transaction-amount income-amount">
                {formatCurrency(inc.amount)}
              </span>
              
              {showConfirm === inc._id ? (
                <div className="delete-confirm">
                  <button 
                    onClick={() => handleDelete(inc._id)} 
                    className="btn-confirm"
                    disabled={deletingId === inc._id}
                  >
                    {deletingId === inc._id ? '...' : '✓'}
                  </button>
                  <button 
                    onClick={cancelDelete} 
                    className="btn-cancel"
                    disabled={deletingId === inc._id}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => confirmDelete(inc._id)} 
                  className="btn-delete"
                  title="Delete income"
                  disabled={deletingId === inc._id}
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

export default IncomeList;
