import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Header from './components/Header';
import CourseStart from './components/CourseStart';
import ModuleList from './components/ModuleList';
import VerificationForm from './components/VerificationForm';
import Profile from './components/Profile';
import TestPage from './components/TestPage';

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/start-course/:link" element={<CourseStart />} />
        <Route path="/course/:courseId/modules" element={<ModuleList />} />
        <Route path="/verify" element={<VerificationForm />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/tests/:testId" element={<TestPage />} />
      </Routes>
    </Router>
  );
};

export default App;