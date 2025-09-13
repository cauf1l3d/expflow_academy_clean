import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [themeValue, setThemeValue] = useState(0); // 0 - light, 1 - dark
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Токен авторизации отсутствует. Пожалуйста, войдите заново.');
      setLoading(false);
      return;
    }

    axios.get('http://127.0.0.1:8000/api/profile/', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setProfile(res.data);
        setThemeValue(res.data.preferred_theme === 'dark' ? 1 : 0);
        setLoading(false);
        document.body.className = res.data.preferred_theme === 'dark' ? 'dark-theme' : 'light-theme';
        localStorage.setItem('theme', res.data.preferred_theme);
      })
      .catch(err => {
        console.error('Error fetching profile:', err.response ? err.response.data : err.message);
        setError('Не удалось загрузить профиль. Проверьте авторизацию или сервер.');
        setLoading(false);
      });
  }, []);

  const handleThemeChange = (value) => {
    const newTheme = value === 1 ? 'dark' : 'light';
    setThemeValue(value);
    const token = localStorage.getItem('token');
    if (token) {
      axios.post('http://127.0.0.1:8000/api/profile/', { theme: newTheme }, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => {
          document.body.className = newTheme === 'dark' ? 'dark-theme' : 'light-theme';
          localStorage.setItem('theme', newTheme);
        })
        .catch(err => console.error('Error updating theme:', err));
    }
  };

  if (loading) return <div className="text-center">Загрузка...</div>;
  if (error) return <div className="content"><p className="text-danger">{error}</p></div>;
  if (!profile) return <div className="content"><p>Профиль не загружен.</p></div>;

  return (
    <div className="content">
      <div className="dashboard-card">
        <h1 className="text-primary">Профиль</h1>
        <div className="row">
          <div className="col-8">
            <p><strong>Имя пользователя:</strong> {profile.username}</p>
            <p><strong>Роль:</strong> {profile.role}</p>
            <p><strong>Монеты:</strong> {profile.coins}</p>
            <h3 className="mt-4">История тестов</h3>
            {profile.test_history && profile.test_history.length > 0 ? (
              <ul className="list-group">
                {profile.test_history.map((result, index) => (
                  <li key={index} className="list-group-item">
                    {result.test}: {result.score}% ({new Date(result.date).toLocaleDateString()})
                  </li>
                ))}
              </ul>
            ) : (
              <p>Нет пройденных тестов.</p>
            )}
          </div>
          <div className="col-4 text-end align-self-center">
            <div className="theme-switch">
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
        </div>
      </div>
    </div>
  );
};

export default Profile;