import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const TestPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get(`http://127.0.0.1:8000/api/tests/${testId}/`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setTest(res.data);
        setTimeLeft(res.data.time_limit * 60); // В секундах
        setLoading(false);
      })
      .catch(err => console.error(err));

    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [testId]);

  const handleAnswer = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const submitTest = () => {
    const token = localStorage.getItem('token');
    axios.post(`http://127.0.0.1:8000/api/tests/${testId}/submit/`, { answers }, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        alert(`Тест завершён! Счет: ${res.data.score}%, Монеты: ${res.data.coins_earned}`);
        navigate('/dashboard');
      })
      .catch(err => console.error(err));
  };

  if (loading) return <div>Загрузка теста...</div>;
  if (!test) return <div>Тест не найден.</div>;
  if (timeLeft === 0) return <div>Время вышло! Тест завершён.</div>;

  return (
    <div className="content">
      <div className="dashboard-card">
        <h1>{test.title}</h1>
        <p>Осталось времени: {Math.floor(timeLeft / 60)}:{timeLeft % 60}</p>
        {test.questions.map(q => (
          <div key={q.id} className="mb-3">
            <p>{q.text}</p>
            {Object.entries(q.options).map(([key, value]) => (
              <div key={key}>
                <input
                  type="radio"
                  id={`${q.id}-${key}`}
                  name={q.id}
                  value={key}
                  onChange={() => handleAnswer(q.id, key)}
                />
                <label htmlFor={`${q.id}-${key}`}>{value}</label>
              </div>
            ))}
          </div>
        ))}
        <button onClick={submitTest} className="btn btn-primary">Завершить тест</button>
      </div>
    </div>
  );
};

export default TestPage;