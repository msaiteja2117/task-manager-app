import React from 'react';
import { FaGithub, FaReact, FaCode, FaHeart } from 'react-icons/fa';
import { useOutletContext } from 'react-router-dom';

function About() {
  // You can access context if needed:
  // const { isDarkMode } = useOutletContext();
  return (
    <div className="about">
      <div className="container">
        <div className="about-content">
          <h2>About Task Manager</h2>
          
          <div className="about-section">
            <h3>What is Task Manager?</h3>
            <p>
              Task Manager is a simple and intuitive To-Do application built with React JS. 
              It helps you organize your daily tasks, track your progress, and stay productive.
            </p>
          </div>

          <div className="about-section">
            <h3>Features</h3>
            <ul className="features-list">
              <li>✅ Add, edit, and delete tasks</li>
              <li>✅ Assign categories (Work, Personal, Shopping, Study, Other) and priorities (High, Medium, Low)</li>
              <li>✅ Add and manage subtasks</li>
              <li>✅ Mark tasks and subtasks as complete or incomplete</li>
              <li>✅ Drag-and-drop to reorder tasks</li>
              <li>✅ Bulk select tasks for group actions</li>
              <li>✅ Filter and search tasks in real time</li>
              <li>✅ Switch between light/dark mode and multiple color themes</li>
              <li>✅ Persistent storage for tasks, user info, and theme preferences (LocalStorage)</li>
              <li>✅ Real-time task statistics (total, completed, pending, deleted, completion rate)</li>
              <li>✅ Simple demo login/signup (LocalStorage-based)</li>
              <li>✅ Beautiful, accessible, and responsive design</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>Technologies Used</h3>
            <div className="tech-stack">
              <div className="tech-item">
                <FaReact className="tech-icon" />
                <span>React JS</span>
              </div>
              <div className="tech-item">
                <FaCode className="tech-icon" />
                <span>JavaScript (ES6+)</span>
              </div>
              <div className="tech-item">
                <FaCode className="tech-icon" />
                <span>CSS3</span>
              </div>
              <div className="tech-item">
                <FaCode className="tech-icon" />
                <span>React Router</span>
              </div>
              <div className="tech-item">
                <FaCode className="tech-icon" />
                <span>React Icons</span>
              </div>
              <div className="tech-item">
                <FaCode className="tech-icon" />
                <span>@hello-pangea/dnd (Drag-and-drop)</span>
              </div>
              <div className="tech-item">
                <FaCode className="tech-icon" />
                <span>LocalStorage API</span>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h3>Learning Objectives</h3>
            <p>
              This project demonstrates key React concepts including:
            </p>
            <ul className="learning-list">
              <li>• Functional Components and Props</li>
              <li>• State Management with useState Hook</li>
              <li>• Side Effects with useEffect Hook</li>
              <li>• Event Handling</li>
              <li>• Conditional Rendering</li>
              <li>• React Router for Navigation</li>
              <li>• LocalStorage API Integration</li>
              <li>• Component Composition</li>
              <li>• Theme toggling and custom themes</li>
              <li>• Drag-and-drop with @hello-pangea/dnd</li>
              <li>• Subtask and bulk operations</li>
              <li>• Real-time search and filter logic</li>
              <li>• Accessibility and responsive design</li>
            </ul>
          </div>

          <div className="about-section">
            <h3>Getting Started</h3>
            <div className="getting-started">
              <p>To run this project locally:</p>
              <ol>
                <li>Install dependencies: <code>npm install</code></li>
                <li>Start the development server: <code>npm start</code></li>
                <li>Open your browser and navigate to <code>http://localhost:3000</code></li>
              </ol>
            </div>
          </div>

          <div className="about-footer">
            <p>
              Built with <FaHeart className="heart-icon" /> for learning React JS
            </p>
            <p className="version">Version 1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About; 