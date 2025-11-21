import React, { useState, useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { FaTasks, FaInfoCircle, FaDownload, FaUpload, FaUser } from 'react-icons/fa';
import ThemeToggle from './components/ThemeToggle';
import apiService from './services/api';
import './styles/App.css';
import { THEME_OPTIONS } from './constants';

function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isDarkModeManual, setIsDarkModeManual] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [deletedTasksCount, setDeletedTasksCount] = useState(0);
  const [themeClass, setThemeClass] = useState('');

  // Detect system color scheme on first load
  useEffect(() => {
    const savedTheme = localStorage.getItem('isDarkMode');
    if (savedTheme !== null) {
      setIsDarkMode(JSON.parse(savedTheme));
      setIsDarkModeManual(true);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkMode(prefersDark);
      setIsDarkModeManual(false);
    }
  }, []);

  // Save manual theme choice
  useEffect(() => {
    if (isDarkModeManual) {
      localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
    }
  }, [isDarkMode, isDarkModeManual]);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Save user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // Load tasks for user
  useEffect(() => {
    if (user) {
      const allTasks = JSON.parse(localStorage.getItem('tasksByUser') || '{}');
      setTasks(allTasks[user.username] || []);
    } else {
      setTasks([]);
    }
  }, [user]);

  // Save tasks for user
  useEffect(() => {
    if (user) {
      const allTasks = JSON.parse(localStorage.getItem('tasksByUser') || '{}');
      allTasks[user.username] = tasks;
      localStorage.setItem('tasksByUser', JSON.stringify(allTasks));
    }
  }, [tasks, user]);

  // Restore theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('themeClass');
    if (savedTheme) setThemeClass(savedTheme);
  }, []);

  // Save theme to localStorage
  useEffect(() => {
    if (themeClass) localStorage.setItem('themeClass', themeClass);
    else localStorage.removeItem('themeClass');
  }, [themeClass]);

  // Auth handlers
  const handleLogin = (username, password) => {
    // For demo: store users in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[username] && users[username].password === password) {
      setUser({ username });
      setError(null);
    } else {
      setError('Invalid username or password');
    }
  };
  const handleSignup = (username, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[username]) {
      setError('Username already exists');
      return;
    }
    users[username] = { password };
    localStorage.setItem('users', JSON.stringify(users));
    setUser({ username });
    setError(null);
  };
  const handleLogout = () => {
    setUser(null);
    setTasks([]);
  };

  // Theme toggle handler
  const handleThemeToggle = () => {
    setIsDarkModeManual(true);
    setIsDarkMode(!isDarkMode);
  };

  if (!user) {
    // Show login/signup form
    return (
      <div className="auth-container">
        <AuthForm onLogin={handleLogin} onSignup={handleSignup} error={error} />
      </div>
    );
  }

  return (
    <div className={`App${isDarkMode ? ' dark-mode' : ''}${themeClass ? ' ' + themeClass : ''}`}>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <FaTasks className="nav-icon" />
            <h1>Task Manager</h1>
          </div>
          <div className="nav-links">
            <label htmlFor="theme-select" style={{ marginRight: 8, fontSize: '0.95em' }} aria-label="Theme selector">
              <select
                id="theme-select"
                value={themeClass}
                onChange={e => setThemeClass(e.target.value)}
                style={{ borderRadius: 8, padding: '0.3em 0.7em', marginRight: 8 }}
                aria-label="Select theme"
              >
                {THEME_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </label>
            <span className="user-info"><FaUser /> {user.username}</span>
            <button className="nav-link" onClick={handleLogout} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Logout</button>
            <Link to="/" className="nav-link">
              <FaTasks /> Home
            </Link>
            <Link to="/about" className="nav-link">
              <FaInfoCircle /> About
            </Link>
            <ThemeToggle isDarkMode={isDarkMode} onToggleTheme={handleThemeToggle} />
          </div>
        </div>
      </nav>
      <main className="main-content">
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}
        <Outlet context={{
          user, tasks, setTasks, filter, setFilter, searchTerm, setSearchTerm, isDarkMode, setIsDarkMode, isLoading, setIsLoading, error, setError, deletedTasksCount, setDeletedTasksCount, apiService
        }} />
      </main>
    </div>
  );
}

function AuthForm({ onLogin, onSignup, error }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      onLogin(username, password);
    } else {
      onSignup(username, password);
    }
  };

  return (
    <div className="auth-form-wrapper">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
        {error && <div className="auth-error">{error}</div>}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">{isLogin ? 'Login' : 'Sign Up'}</button>
        <button type="button" className="btn btn-secondary" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Need an account? Sign Up' : 'Already have an account? Login'}
        </button>
      </form>
    </div>
  );
}

export default App; 