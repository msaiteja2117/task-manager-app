import React, { useState } from 'react';
import { FaPlus, FaTimes, FaCalendarAlt, FaTag, FaFlag, FaListUl, FaTrash } from 'react-icons/fa';
import { CATEGORIES, PRIORITIES } from '../constants';

function AddTask({ onAddTask }) {
  const [taskText, setTaskText] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState(PRIORITIES[1]); // Default to Medium
  const [subtasks, setSubtasks] = useState([]);
  const [subtaskInput, setSubtaskInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText.trim(), dueDate, category, priority, subtasks);
      setTaskText('');
      setDueDate('');
      setCategory(CATEGORIES[0]);
      setPriority(PRIORITIES[1]);
      setSubtasks([]);
      setSubtaskInput('');
      setIsExpanded(false);
    }
  };

  const handleCancel = () => {
    setTaskText('');
    setDueDate('');
    setCategory(CATEGORIES[0]);
    setPriority(PRIORITIES[1]);
    setSubtasks([]);
    setSubtaskInput('');
    setIsExpanded(false);
  };

  const handleAddSubtask = () => {
    if (subtaskInput.trim()) {
      setSubtasks([...subtasks, { text: subtaskInput.trim(), completed: false }]);
      setSubtaskInput('');
    }
  };

  const handleRemoveSubtask = (idx) => {
    setSubtasks(subtasks.filter((_, i) => i !== idx));
  };

  const handleSubtaskInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSubtask();
    }
  };

  const handleSubtaskTextChange = (idx, value) => {
    setSubtasks(subtasks.map((st, i) => i === idx ? { ...st, text: value } : st));
  };

  return (
    <div className="add-task">
      {!isExpanded ? (
        <button 
          className="add-task-btn"
          onClick={() => setIsExpanded(true)}
        >
          <FaPlus className="add-icon" />
          Add New Task
        </button>
      ) : (
        <form className="add-task-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <h3>Add New Task</h3>
            <button 
              type="button" 
              className="close-btn"
              onClick={handleCancel}
            >
              <FaTimes />
            </button>
          </div>
          
          <div className="form-group">
            <textarea
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
              placeholder="Enter your task description..."
              className="task-input"
              rows="3"
              autoFocus
            />
          </div>
          
          <div className="form-group">
            <label className="due-date-label">
              <FaCalendarAlt className="calendar-icon" /> Due Date:
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="due-date-input"
              />
            </label>
          </div>
          
          <div className="form-group">
            <label className="category-label">
              <FaTag className="tag-icon" /> Category:
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="category-select"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </label>
          </div>
          
          <div className="form-group">
            <label className="priority-label">
              <FaFlag className="flag-icon" /> Priority:
              <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
                className="priority-select"
              >
                {PRIORITIES.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </label>
          </div>
          
          <div className="form-group">
            <label className="subtasks-label">
              <FaListUl className="subtasks-icon" /> Subtasks:
              <div className="subtasks-input-group">
                <input
                  type="text"
                  value={subtaskInput}
                  onChange={e => setSubtaskInput(e.target.value)}
                  onKeyDown={handleSubtaskInputKeyDown}
                  placeholder="Add a subtask and press Enter or +"
                  className="subtask-input"
                />
                <button type="button" className="btn btn-secondary" onClick={handleAddSubtask}>
                  <FaPlus />
                </button>
              </div>
              <ul className="subtasks-list">
                {subtasks.map((subtask, idx) => (
                  <li key={idx} className="subtask-item">
                    <input
                      type="text"
                      value={subtask.text}
                      onChange={e => handleSubtaskTextChange(idx, e.target.value)}
                      className="subtask-edit-input"
                    />
                    <button type="button" className="remove-subtask-btn" onClick={() => handleRemoveSubtask(idx)}>
                      <FaTrash />
                    </button>
                  </li>
                ))}
              </ul>
            </label>
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={!taskText.trim()}
            >
              <FaPlus className="btn-icon" />
              Add Task
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AddTask; 