import React from 'react';
import { FaChartBar, FaCheckCircle, FaClock, FaTrash } from 'react-icons/fa';

function TaskStats({ tasks, completedTasks, pendingTasks, deletedTasks = 0 }) {
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="task-stats">
      <div className="stats-header">
        <FaChartBar className="stats-icon" />
        <h3>Task Statistics</h3>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total">
            <FaChartBar />
          </div>
          <div className="stat-info">
            <span className="stat-number">{totalTasks}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon completed">
            <FaCheckCircle />
          </div>
          <div className="stat-info">
            <span className="stat-number">{completedTasks}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon pending">
            <FaClock />
          </div>
          <div className="stat-info">
            <span className="stat-number">{pendingTasks}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon deleted">
            <FaTrash />
          </div>
          <div className="stat-info">
            <span className="stat-number">{deletedTasks}</span>
            <span className="stat-label">Deleted</span>
          </div>
        </div>
      </div>
      
      <div className="completion-progress">
        <div className="progress-header">
          <span>Completion Rate</span>
          <span>{completionRate}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default TaskStats; 