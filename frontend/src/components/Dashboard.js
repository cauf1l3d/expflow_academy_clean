import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [role, setRole] = useState('');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coins, setCoins] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setRole(decoded.role || 'employee');
        setLoading(false);
      } catch (err) {
        console.error('Invalid token', err);
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

useEffect(() => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.className = savedTheme === 'dark' ? 'dark-theme' : 'light-theme';
}, []);

  useEffect(() => {
    if (role) {
      const token = localStorage.getItem('token');
      if (role === 'director' || role === 'hr') {
        axios.get('/api/stats/', { headers: { Authorization: `Bearer ${token}` } })
          .then(res => setStats(res.data))
          .catch(err => console.error('Stats error', err));
      }
      if (role === 'employee') {
        axios.get('/api/user/', { headers: { Authorization: `Bearer ${token}` } })
          .then(res => setCoins(res.data.coins || 10))
          .catch(err => console.error('User data error', err));
      }
    }
  }, [role]);

  const handleCourses = () => navigate('/courses');
  const handleTests = () => navigate('/tests');
  const handleProfile = () => navigate('/profile');

  if (loading) return <div className="text-center">Загрузка...</div>;

  if (role === 'employee') {
    return (
      <div className="content">
        <div className="dashboard-card">
          <h1 className="text-primary">Привет, сотрудник!</h1>
          <p className="lead">Ваши монеты: {coins}</p>
          <div className="d-grid gap-2 col-6 mx-auto">
            <button className="btn btn-custom btn-primary" onClick={handleCourses}>Курсы</button>
            <button className="btn btn-custom btn-success" onClick={handleTests}>Тесты</button>
            <button className="btn btn-custom btn-info" onClick={handleProfile}>Профиль</button>
          </div>
        </div>
      </div>
    );
  } else if (role === 'hr') {
    return (
      <div className="content">
        <div className="dashboard-card">
          <h1 className="text-success">HR Дашборд</h1>
          <p>Сводка документов: {JSON.stringify(stats?.hr_stats)}</p>
          <div className="d-grid gap-2 col-6 mx-auto">
            <button className="btn btn-custom btn-primary" onClick={handleCourses}>Управление курсами</button>
            <button className="btn btn-custom btn-success" onClick={handleTests}>Назначить тесты</button>
            <button className="btn btn-custom btn-info" onClick={handleProfile}>Сотрудники</button>
          </div>
        </div>
      </div>
    );
  } else if (role === 'director') {
    return (
      <div className="content">
        <div className="dashboard-card">
          <h1 className="text-danger">Директор Статистика</h1>
          <table className="table table-striped">
            <thead><tr><th>Сотрудник</th><th>Тесты</th></tr></thead>
            <tbody>{Object.entries(stats?.stats || {}).map(([key, val]) => <tr key={key}><td>{key}</td><td>{JSON.stringify(val)}</td></tr>)}</tbody>
          </table>
          <div className="d-grid gap-2 col-6 mx-auto">
            <button className="btn btn-custom btn-primary" onClick={handleCourses}>Детальная статистика</button>
          </div>
        </div>
      </div>
    );
  } else if (role === 'admin') {
    return (
      <div className="content">
        <div className="dashboard-card">
          <h1 className="text-info">Привет, админ!</h1>
          <p>Здесь полный доступ. Перейди в <a href="/admin">/admin</a> для редактирования.</p>
          <div className="d-grid gap-2 col-6 mx-auto">
            <button className="btn btn-custom btn-primary" onClick={handleCourses}>Управление</button>
            <button className="btn btn-custom btn-success" onClick={() => navigate('/admin')}>Админка</button>
          </div>
        </div>
      </div>
    );
  }
  return <div className="text-center">Роль не определена. Выйди и войди заново.</div>;
};

export default Dashboard;