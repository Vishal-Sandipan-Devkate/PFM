import React, { useState, useEffect } from "react";
import "./AddTransactionModel.css";

const AddTransactionModal = ({ type, onSubmit, onAdd, onClose, editData }) => {
  const [formData, setFormData] = useState({
    title: "",
    source: "",
    amount: "",
    date: new Date().toISOString().split('T')[0],
    category: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Populate form with edit data
  useEffect(() => {
    if (editData) {
      setFormData({
        title: editData.title || "",
        source: editData.source || "",
        amount: editData.amount?.toString() || "",
        date: editData.date ? new Date(editData.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        category: editData.category || "",
        description: editData.description || "",
      });
    }
  }, [editData]);

  const incomeCategories = [
    // keep categories aligned with backend enum: ["Salary","Business","Investments","Other"]
    "Salary", "Business", "Investments", "Other"
  ];

  const expenseCategories = [
    // keep categories aligned with backend enum:
    // ["Food","Transportation","Bills","Entertainment","Health","Shopping","Other"]
    "Food", "Transportation", "Bills", "Entertainment", 
    "Health", "Shopping", "Other"
  ];

  const categories = type === "income" ? incomeCategories : expenseCategories;

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (type === "expense" && !formData.title.trim()) {
      newErrors.title = "Title is required";
    }
    if (type === "income" && !formData.source.trim()) {
      newErrors.source = "Source is required";
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }
    if (!formData.date) {
      newErrors.date = "Date is required";
    }
    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Map frontend form keys to backend model keys and normalize values
      const mappedCategory = (() => {
        // Normalize a few common synonyms
        if (!formData.category) return formData.category;
        if (formData.category === 'Transport') return 'Transportation';
        if (formData.category === 'Investment') return 'Investments';
        return formData.category;
      })();

      const submitData = {
        // backend expects fields: title/source, amount, date, category, notes
        ...formData,
        amount: parseFloat(formData.amount),
        category: mappedCategory,
        notes: formData.description || ''
      };
      const submitFn = onSubmit || onAdd;
      if (typeof submitFn !== 'function') {
        throw new Error('No submit handler provided');
      }
      await submitFn(submitData);
      onClose();
    } catch (error) {
      console.error("Error submitting transaction:", error);
      setErrors({ submit: "Failed to save transaction. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      onClose();
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      salary: "💰", freelance: "💼", business: "🏢", investment: "📈",
      gift: "🎁", bonus: "🎉", food: "🍔", transport: "🚗",
      shopping: "🛍️", entertainment: "🎬", bills: "📄", health: "🏥",
      education: "📚", rent: "🏠", other: "💳"
    };
    return icons[category?.toLowerCase()] || "💸";
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className={`modal modal-${type}`}>
        <div className="modal-header">
          <h2 className="modal-title">
            <span className="modal-icon">
              {type === "income" ? "📈" : "📉"}
            </span>
            {editData ? "Edit" : "Add"} {type === "income" ? "Income" : "Expense"}
          </h2>
          <button 
            className="modal-close" 
            onClick={onClose}
            type="button"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {errors.submit && (
          <div className="alert alert-error">
            <span>⚠️</span>
            <span>{errors.submit}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor={type === "income" ? "source" : "title"} className="form-label">
              {type === "income" ? "Income Source" : "Expense Title"}
              <span className="required">*</span>
            </label>
            <input
              id={type === "income" ? "source" : "title"}
              type="text"
              name={type === "income" ? "source" : "title"}
              placeholder={type === "income" ? "e.g., Salary, Freelance" : "e.g., Groceries, Cab fare"}
              value={type === "income" ? formData.source : formData.title}
              onChange={handleChange}
              className={`form-input ${errors.title || errors.source ? 'error' : ''}`}
              disabled={loading}
              required
            />
            {(errors.title || errors.source) && (
              <span className="form-error">{errors.title || errors.source}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="amount" className="form-label">
              Amount (₹)
              <span className="required">*</span>
            </label>
            <input
              id="amount"
              type="number"
              name="amount"
              placeholder="0"
              value={formData.amount}
              onChange={handleChange}
              className={`form-input ${errors.amount ? 'error' : ''}`}
              min="0"
              step="0.01"
              disabled={loading}
              required
            />
            {errors.amount && (
              <span className="form-error">{errors.amount}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="date" className="form-label">
              Date
              <span className="required">*</span>
            </label>
            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`form-input ${errors.date ? 'error' : ''}`}
              max={new Date().toISOString().split('T')[0]}
              disabled={loading}
              required
            />
            {errors.date && (
              <span className="form-error">{errors.date}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category
              <span className="required">*</span>
            </label>
            <div className="select-wrapper">
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`form-select ${errors.category ? 'error' : ''}`}
                disabled={loading}
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {getCategoryIcon(cat)} {cat}
                  </option>
                ))}
              </select>
            </div>
            {errors.category && (
              <span className="form-error">{errors.category}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Add any additional notes..."
              value={formData.description}
              onChange={handleChange}
              className="form-textarea"
              rows="3"
              disabled={loading}
            ></textarea>
          </div>

          <div className="modal-buttons">
            <button 
              type="submit" 
              className={`btn btn-primary btn-${type}`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  {editData ? "Updating..." : "Adding..."}
                </>
              ) : (
                <>
                  <span>{type === "income" ? "💰" : "💸"}</span>
                  {editData ? "Update" : "Add"} {type === "income" ? "Income" : "Expense"}
                </>
              )}
            </button>
            <button 
              type="button" 
              onClick={onClose} 
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;