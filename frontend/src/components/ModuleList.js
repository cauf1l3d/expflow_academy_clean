import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const ModuleList = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get(`http://127.0.0.1:8000/api/modules/${courseId}/`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setModules(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [courseId]);

  const completeModule = (moduleId) => {
    const token = localStorage.getItem('token');
    axios.post(`http://127.0.0.1:8000/api/modules/${moduleId}/complete/`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(() => setModules(modules.map(m => m.id === moduleId ? { ...m, completed: true } : m)))
      .catch(err => console.error(err));
  };

  const startTest = (testId) => {
    navigate(`/tests/${testId}`);
  };

  if (loading) return <div>Загрузка модулей...</div>;

  return (
    <div className="content">
      <div className="dashboard-card">
        <h1>Модули курса</h1>
        <ul>
          {modules.map(module => (
            <li key={module.id} className="mb-3 p-3 border rounded">
              <h3>{module.title}</h3>
              <p dangerouslySetInnerHTML={{ __html: module.content }}></p>
              {!module.completed && <button onClick={() => completeModule(module.id)} className="btn btn-success me-2">Завершить</button>}
              {module.completed && <span className="badge bg-success">✓ Завершено</span>}
              {module.is_test_required && module.completed && module.test_id && (
                <button onClick={() => startTest(module.test_id)} className="btn btn-primary">Пройти тест</button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ModuleList;