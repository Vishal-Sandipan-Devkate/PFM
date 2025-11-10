import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css"; // Assuming you have a CSS file for styling

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Brand */}
        <Link to={user ? "/dashboard" : "/"} className="navbar-brand">
          <span className="brand-icon">💰</span>
          <span className="brand-text">Finance Manager</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-menu desktop-menu">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className={`nav-link ${isActive("/dashboard") ? "active" : ""}`}
              >
                <span className="nav-icon">📊</span>
                Dashboard
              </Link>
              <Link
                to="/income"
                className={`nav-link ${isActive("/income") ? "active" : ""}`}
              >
                <span className="nav-icon">📈</span>
                Income
              </Link>
              <Link
                to="/expense"
                className={`nav-link ${isActive("/expense") ? "active" : ""}`}
              >
                <span className="nav-icon">📉</span>
                Expenses
              </Link>
              <div className="nav-user">
                <div className="user-info">
                  <span className="user-avatar">{user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}</span>
                  <span className="user-name">{user?.name || user?.email}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-logout">
                  <span>🚪</span> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`nav-link ${isActive("/login") ? "active" : ""}`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-register"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`mobile-menu-toggle ${isMobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "active" : ""}`}>
        {user ? (
          <>
            <div className="mobile-user-info">
              <span className="user-avatar-mobile">{user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}</span>
              <div className="user-details">
                <span className="user-name-mobile">{user?.name || "User"}</span>
                <span className="user-email-mobile">{user?.email}</span>
              </div>
            </div>
            <Link
              to="/dashboard"
              className={`mobile-nav-link ${isActive("/dashboard") ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">📊</span>
              Dashboard
            </Link>
            <Link
              to="/income"
              className={`mobile-nav-link ${isActive("/income") ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">📈</span>
              Income
            </Link>
            <Link
              to="/expense"
              className={`mobile-nav-link ${isActive("/expense") ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">📉</span>
              Expenses
            </Link>
            <button onClick={handleLogout} className="btn btn-logout mobile-logout">
              <span>🚪</span> Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`mobile-nav-link ${isActive("/login") ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="btn btn-register mobile-register"
              onClick={closeMobileMenu}
            >
              Sign Up
            </Link>
          </>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
      )}
    </nav>
  );
};

export default Navbar;