import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Header = () => {
  const [themeValue, setThemeValue] = useState(0); // 0 - light, 1 - dark
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setThemeValue(savedTheme === 'dark' ? 1 : 0);
    document.body.className = savedTheme === 'dark' ? 'dark-theme' : 'light-theme';
    setLoading(false);
  }, []);

  const handleThemeChange = (value) => {
    const newTheme = value === 1 ? 'dark' : 'light';
    setThemeValue(value);
    document.body.className = newTheme === 'dark' ? 'dark-theme' : 'light-theme';
    localStorage.setItem('theme', newTheme);

    const token = localStorage.getItem('token');
    if (token) {
      axios.post('http://127.0.0.1:8000/api/profile/', { theme: newTheme }, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .catch(err => console.error('Error updating theme:', err));
    }
  };

  if (loading) return null;

  const navbarClass = themeValue === 1 ? 'navbar navbar-expand-lg navbar-dark bg-dark' : 'navbar navbar-expand-lg navbar-light bg-light';

  return (
    <nav className={navbarClass}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">ExpFlow Academy</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/dashboard">Главная страница</Link>
          <Link className="nav-link" to="/courses">Курсы</Link>
          <Link className="nav-link" to="/tests">Тесты</Link>
          <Link className="nav-link" to="/profile">Профиль</Link>
        </div>
        <div className="theme-switch ms-auto">
          <i className="fas fa-sun theme-icon" style={{ color: themeValue === 0 ? '#FFD700' : '#6B7280' }}></i>
          <input
            type="range"
            min="0"
            max="1"
            step="1"
            value={themeValue}
            onChange={(e) => handleThemeChange(parseInt(e.target.value))}
            className="ios-slider"
            id="theme-slider"
          />
          <i className="fas fa-moon theme-icon" style={{ color: themeValue === 1 ? '#FFD700' : '#6B7280' }}></i>
        </div>
      </div>
    </nav>
  );
};

export default Header;