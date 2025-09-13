import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Tests = () => {
  const [tests, setTests] = useState([]);
  const [currentTest, setCurrentTest] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('/api/tests/', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        setTests(res.data);
        setCurrentTest(res.data[0]);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching tests:', err);
        setLoading(false);
      });
  }, []);

  const handleSubmit = () => {
    if (selectedAnswer) {
      setSubmitted(true);
      alert(`Ответ "${selectedAnswer}" отправлен`);
    }
  };

  if (loading) return <div className="text-center">Загрузка...</div>;

  if (!currentTest) return <div className="text-center">Нет доступных тестов.</div>;

  return (
    <div className="content">
      <div className="dashboard-card">
        <h1 className="text-primary">Тесты для консультанта</h1>
        <div>
          <h4>{currentTest.question}</h4>
          {!submitted ? (
            <div>
              {currentTest.options.map((option, index) => (
                <div key={index} className="form-check">
                  <input
                    type="radio"
                    className="form-check-input"
                    name="answer"
                    value={option}
                    onChange={e => setSelectedAnswer(e.target.value)}
                  />
                  <label className="form-check-label">{option}</label>
                </div>
              ))}
              <button className="btn btn-custom btn-success mt-3" onClick={handleSubmit} disabled={!selectedAnswer}>
                Отправить
              </button>
            </div>
          ) : (
            <p>Ответ отправлен. Результат: {currentTest.correctAnswer === selectedAnswer ? 'Правильно!' : 'Неверно.'}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tests;