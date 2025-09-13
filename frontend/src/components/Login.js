import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      setError('Заполните оба поля');
      return;
    }
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/token/', { username, password }, {
        headers: { 'Content-Type': 'application/json' }
      });
      localStorage.setItem('token', res.data.access);
      navigate('/dashboard');
    } catch (err) {
      setError('Неверное имя пользователя или пароль');
      console.error('Login error:', err);
    }
  };

  return (
    <div className="content">
      <div className="dashboard-card">
        <h2>Вход в ExpFlow Academy</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <input type="text" className="form-control mb-2" placeholder="Имя пользователя" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" className="form-control mb-2" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={handleLogin} className="btn btn-primary w-100">Войти</button>
      </div>
    </div>
  );
};

export default Login;