import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const CourseStart = () => {
  const { link } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [courseId, setCourseId] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/start-course/${link}/`)
      .then(res => {
        localStorage.setItem('token', res.data.access); // Сохраняем токен
        setCourseId(res.data.course_id);
        setMessage(res.data.message);
        setLoading(false);
      })
      .catch(err => {
        setMessage('Неверная ссылка или ошибка доступа.');
        console.error(err);
        setLoading(false);
      });
  }, [link]);

  const handleStart = () => {
    if (courseId) {
      navigate(`/course/${courseId}/modules`); // Программное перенаправление
    } else {
      alert('Ошибка: курс не определён. Обновите страницу или попробуйте позже.');
    }
  };

  if (loading) return <div className="text-center">Загрузка...</div>;

  return (
    <div className="content">
      <div className="dashboard-card">
        <h1>Добро пожаловать в ExpFlow Academy</h1>
        <p>В наше тестовое подразделение для экспресс-подготовки профессионалов и экспертов на всех позициях.</p>
        <p>{message}</p>
        <button className="btn btn-primary" onClick={handleStart} disabled={!courseId}>
          Начать курс
        </button>
      </div>
    </div>
  );
};

export default CourseStart;