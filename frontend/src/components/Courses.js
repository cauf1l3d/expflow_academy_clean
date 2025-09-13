import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('/api/courses/', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching courses:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center">Загрузка...</div>;

  return (
    <div className="content">
      <div className="dashboard-card">
        <h1 className="text-primary">Обучающие модули для консультанта</h1>
        {courses.length === 0 ? (
          <p>Нет доступных модулей.</p>
        ) : (
          <div className="row g-4">
            {courses.map(course => (
              <div className="col-md-4" key={course.id}>
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">{course.title}</h5>
                    <p className="card-text">{course.description}</p>
                    <button className="btn btn-custom btn-primary" onClick={() => alert(`Просмотр ${course.title}`)}>Просмотреть</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;