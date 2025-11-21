import React, { useState } from 'react';
import { FaCheckCircle, FaCircle, FaTrash, FaClock, FaCalendarAlt, FaExclamationTriangle, FaFlag, FaListUl, FaEdit, FaTag, FaPlus } from 'react-icons/fa';
import { CATEGORIES, PRIORITIES } from '../constants';

function TaskItem({ task, onToggle, onDelete, onEditTask }) {
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Due date logic
  const getDueStatus = () => {
    if (!task.dueDate) return null;
    const now = new Date();
    const due = new Date(task.dueDate);
    const diff = (due - now) / (1000 * 60 * 60 * 24); // days
    if (diff < 0) return 'overdue';
    if (diff < 2) return 'soon';
    return null;
  };
  const dueStatus = getDueStatus();

  // Subtasks logic
  const [subtasks, setSubtasks] = useState(task.subtasks || []);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editDueDate, setEditDueDate] = useState(task.dueDate || '');
  const [editCategory, setEditCategory] = useState(task.category || CATEGORIES[0]);
  const [editPriority, setEditPriority] = useState(task.priority || PRIORITIES[1]);
  const [editSubtasks, setEditSubtasks] = useState(subtasks);
  const [subtaskInput, setSubtaskInput] = useState('');

  const handleSubtaskToggle = (idx) => {
    const updated = subtasks.map((st, i) => i === idx ? { ...st, completed: !st.completed } : st);
    setSubtasks(updated);
    // Optionally, auto-complete main task if all subtasks are done
    if (updated.length > 0 && updated.every(st => st.completed)) {
      if (!task.completed) onToggle(task.id);
    } else {
      if (task.completed) onToggle(task.id);
    }
  };

  React.useEffect(() => {
    // Keep local subtasks in sync with parent task
    setSubtasks(task.subtasks || []);
  }, [task.subtasks]);

  // Edit form handlers
  const handleEditSubtaskToggle = (idx) => {
    setEditSubtasks(editSubtasks.map((st, i) => i === idx ? { ...st, completed: !st.completed } : st));
  };
  const handleEditSubtaskTextChange = (idx, value) => {
    setEditSubtasks(editSubtasks.map((st, i) => i === idx ? { ...st, text: value } : st));
  };
  const handleRemoveEditSubtask = (idx) => {
    setEditSubtasks(editSubtasks.filter((_, i) => i !== idx));
  };
  const handleAddEditSubtask = () => {
    if (subtaskInput.trim()) {
      setEditSubtasks([...editSubtasks, { text: subtaskInput.trim(), completed: false }]);
      setSubtaskInput('');
    }
  };
  const handleEditSubtaskInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddEditSubtask();
    }
  };
  const handleEditSave = () => {
    onEditTask(task.id, {
      text: editText,
      dueDate: editDueDate,
      category: editCategory,
      priority: editPriority,
      subtasks: editSubtasks
    });
    setIsEditing(false);
  };
  const handleEditCancel = () => {
    setIsEditing(false);
    setEditText(task.text);
    setEditDueDate(task.dueDate || '');
    setEditCategory(task.category || CATEGORIES[0]);
    setEditPriority(task.priority || PRIORITIES[1]);
    setEditSubtasks(task.subtasks || []);
    setSubtaskInput('');
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''} ${dueStatus ? dueStatus : ''}`}>
      <div className="task-content">
        <button 
          className="task-toggle"
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed ? (
            <FaCheckCircle className="check-icon completed" />
          ) : (
            <FaCircle className="check-icon" />
          )}
        </button>
        <div className="task-details">
          {isEditing ? (
            <div className="edit-task-form">
              <input
                type="text"
                value={editText}
                onChange={e => setEditText(e.target.value)}
                className="task-input"
              />
              <div className="edit-form-row">
                <label>
                  <FaCalendarAlt className="calendar-icon" />
                  <input
                    type="date"
                    value={editDueDate}
                    onChange={e => setEditDueDate(e.target.value)}
                    className="due-date-input"
                  />
                </label>
                <label>
                  <FaTag className="tag-icon" />
                  <select
                    value={editCategory}
                    onChange={e => setEditCategory(e.target.value)}
                    className="category-select"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <FaFlag className="flag-icon" />
                  <select
                    value={editPriority}
                    onChange={e => setEditPriority(e.target.value)}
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
                      onKeyDown={handleEditSubtaskInputKeyDown}
                      placeholder="Add a subtask and press Enter or +"
                      className="subtask-input"
                    />
                    <button type="button" className="btn btn-secondary" onClick={handleAddEditSubtask}>
                      <FaPlus />
                    </button>
                  </div>
                  <ul className="subtasks-list">
                    {editSubtasks.map((subtask, idx) => (
                      <li key={idx} className={`subtask-item${subtask.completed ? ' completed' : ''}`}>
                        <input
                          type="checkbox"
                          checked={subtask.completed}
                          onChange={() => handleEditSubtaskToggle(idx)}
                        />
                        <input
                          type="text"
                          value={subtask.text}
                          onChange={e => handleEditSubtaskTextChange(idx, e.target.value)}
                          className="subtask-edit-input"
                        />
                        <button type="button" className="remove-subtask-btn" onClick={() => handleRemoveEditSubtask(idx)}>
                          <FaTrash />
                        </button>
                      </li>
                    ))}
                  </ul>
                </label>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleEditCancel}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleEditSave}>Save</button>
              </div>
            </div>
          ) : (
            <>
              <p className={`task-text ${task.completed ? 'completed' : ''}`}>
                {task.text}
                {task.category && (
                  <span className={`task-category category-${task.category.toLowerCase()}`}>
                    {task.category}
                  </span>
                )}
                {task.priority && (
                  <span className={`task-priority priority-${task.priority.toLowerCase()}`}>
                    <FaFlag className="flag-icon" /> {task.priority}
                  </span>
                )}
              </p>
              <div className="task-meta">
                <span className="task-date">
                  <FaClock className="clock-icon" />
                  {formatDate(task.createdAt)}
                </span>
                {task.dueDate && (
                  <span className={`task-due-date ${dueStatus || ''}`}>
                    <FaCalendarAlt className="calendar-icon" />
                    Due: {formatDate(task.dueDate)}
                    {dueStatus === 'overdue' && (
                      <span className="due-warning"> <FaExclamationTriangle className="warning-icon" /> Overdue</span>
                    )}
                    {dueStatus === 'soon' && (
                      <span className="due-soon"> <FaExclamationTriangle className="soon-icon" /> Due Soon</span>
                    )}
                  </span>
                )}
              </div>
              {subtasks && subtasks.length > 0 && (
                <div className="subtasks-section">
                  <span className="subtasks-label"><FaListUl className="subtasks-icon" /> Subtasks:</span>
                  <ul className="subtasks-list">
                    {subtasks.map((subtask, idx) => (
                      <li key={idx} className={`subtask-item${subtask.completed ? ' completed' : ''}`}>
                        <label>
                          <input
                            type="checkbox"
                            checked={subtask.completed}
                            onChange={() => handleSubtaskToggle(idx)}
                          />
                          <span className="subtask-text">{subtask.text}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
        <button 
          className="task-delete"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <FaTrash className="delete-icon" />
        </button>
        <button
          className="task-edit"
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
        >
          <FaEdit className="edit-icon" />
        </button>
      </div>
    </div>
  );
}

export default TaskItem; 