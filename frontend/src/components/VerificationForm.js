import React, { useState } from 'react';
import axios from 'axios';

const VerificationForm = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    middle_name: '',
    date_of_birth: '',
    desired_position: '',
    about: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    axios.post('http://127.0.0.1:8000/api/verify/', formData, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        alert('Профиль верифицирован! Получено 50 монет.');
        window.location.href = '/dashboard';
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="content">
      <div className="dashboard-card">
        <h1>Верификация профиля</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" name="first_name" placeholder="Имя" onChange={handleChange} required />
          <input type="text" name="last_name" placeholder="Фамилия" onChange={handleChange} required />
          <input type="text" name="middle_name" placeholder="Отчество" onChange={handleChange} />
          <input type="date" name="date_of_birth" onChange={handleChange} required />
          <input type="text" name="desired_position" placeholder="Желаемая должность" onChange={handleChange} required />
          <textarea name="about" placeholder="О себе" onChange={handleChange} required />
          <button type="submit" disabled={loading}>Верифицировать</button>
        </form>
      </div>
    </div>
  );
};

export default VerificationForm;