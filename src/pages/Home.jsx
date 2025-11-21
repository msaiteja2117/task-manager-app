import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { FaFilter, FaCheckCircle, FaCircle, FaTrash, FaDownload } from 'react-icons/fa';
import AddTask from '../components/AddTask';
import TaskList from '../components/TaskList';
import SearchBar from '../components/SearchBar';
import TaskStats from '../components/TaskStats';
import { CATEGORIES, PRIORITIES } from '../constants';

function Home() {
  const {
    user,
    tasks,
    setTasks,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    isLoading,
    deletedTasksCount,
    apiService
  } = useOutletContext();

  const [categoryFilter, setCategoryFilter] = React.useState('All');
  const [priorityFilter, setPriorityFilter] = React.useState('All');

  // Filtering by category
  const filteredByCategory = categoryFilter === 'All'
    ? tasks
    : tasks.filter(task => task.category === categoryFilter);

  // Filtering by priority
  const filteredByPriority = priorityFilter === 'All'
    ? filteredByCategory
    : filteredByCategory.filter(task => task.priority === priorityFilter);

  // Filtering by status and search
  const getFilteredTasks = () => {
    let filteredTasks = filteredByPriority;
    if (searchTerm.trim()) {
      filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    switch (filter) {
      case 'completed':
        return filteredTasks.filter(task => task.completed);
      case 'pending':
        return filteredTasks.filter(task => !task.completed);
      default:
        return filteredTasks;
    }
  };

  // Add task handler
  const addTask = (taskText, dueDate, category, priority, subtasks) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: dueDate || null,
      category: category || 'Other',
      priority: priority || 'Medium',
      subtasks: subtasks || []
    };
    setTasks([...tasks, newTask]);
  };

  // Toggle task completion
  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete task
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Edit task handler
  const editTask = (taskId, updatedFields) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, ...updatedFields } : task
    ));
  };

  // Load tasks from API
  const loadTasksFromAPI = async () => {
    // Use apiService if needed
  };

  // Reorder handler for drag-and-drop
  const reorderTasks = (newOrder) => {
    setTasks(newOrder);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  // Add state for undo import
  const [lastTasksBackup, setLastTasksBackup] = React.useState(null);
  const [importSummary, setImportSummary] = React.useState(null);

  // Helper: generate unique id
  const generateId = () => Date.now() + Math.floor(Math.random() * 10000);

  // CSV template download
  const handleDownloadCSVTemplate = () => {
    const header = 'id,text,completed,createdAt,dueDate,category,priority,subtasks';
    const example = '1,"Sample Task",false,2024-06-01T10:00:00.000Z,2024-06-10,Work,High,"[{\"id\":101,\"description\":\"Subtask\",\"completed\":false}]"';
    const csv = `${header}\n${example}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Enhanced import handler
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      let importedTasks = [];
      let failed = [];
      let skipped = 0;
      let imported = 0;
      let now = new Date().toISOString();
      if (file.name.endsWith('.json')) {
        try {
          let raw = JSON.parse(event.target.result);
          // Accept {tasks: [...]} or just [...]
          if (Array.isArray(raw)) importedTasks = raw;
          else if (raw.tasks && Array.isArray(raw.tasks)) importedTasks = raw.tasks;
          else throw new Error('JSON must be an array or {tasks: [...]}');
        } catch (err) {
          alert('Invalid JSON file: ' + err.message);
          setImportSummary({ imported: 0, skipped: 0, failed: 1, details: [err.message] });
          return;
        }
      } else if (file.name.endsWith('.csv')) {
        const lines = event.target.result.split('\n').filter(Boolean);
        const [header, ...rows] = lines;
        const keys = header.split(',');
        importedTasks = rows.map((row, idx) => {
          const values = row.split(',');
          const obj = {};
          keys.forEach((key, i) => {
            if (key === 'subtasks') {
              try {
                obj[key] = JSON.parse(values[i]);
              } catch {
                obj[key] = [];
              }
            } else if (key === 'completed') {
              obj[key] = values[i] === 'true';
            } else {
              obj[key] = values[i].replace(/^"|"$/g, '');
            }
          });
          return obj;
        });
      }
      // Validate and normalize
      const existingIds = new Set(tasks.map(t => t.id));
      const newTasks = [];
      const details = [];
      importedTasks.forEach((t, idx) => {
        try {
          // Accept 'text' or 'description'
          let text = t.text || t.description;
          if (!text) throw `Task at index ${idx} missing 'text' or 'description'`;
          let id = Number(t.id);
          if (!id || existingIds.has(id)) id = generateId();
          let createdAt = t.createdAt || now;
          let dueDate = t.dueDate || null;
          let category = t.category || 'Other';
          let priority = t.priority || 'Medium';
          // Subtasks: accept array or stringified array
          let subtasks = t.subtasks;
          if (typeof subtasks === 'string') {
            try { subtasks = JSON.parse(subtasks); } catch { subtasks = []; }
          }
          if (!Array.isArray(subtasks)) subtasks = [];
          newTasks.push({ id, text, completed: !!t.completed, createdAt, dueDate, category, priority, subtasks });
          imported++;
        } catch (err) {
          failed.push(`Task ${t.id || idx}: ${err}`);
        }
      });
      // Merge
      setLastTasksBackup(tasks);
      setTasks([...tasks, ...newTasks]);
      setImportSummary({ imported, skipped, failed: failed.length, details: failed });
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  // Undo last import
  const handleUndoImport = () => {
    if (lastTasksBackup) setTasks(lastTasksBackup);
    setLastTasksBackup(null);
    setImportSummary(null);
  };

  // Enhanced export: select fields and date range
  const handleExportJSON = () => {
    let fields = window.prompt('Enter fields to export (comma separated, e.g. id,text,completed,createdAt,dueDate,category,priority,subtasks):', 'id,text,completed,createdAt,dueDate,category,priority,subtasks');
    if (!fields) return;
    fields = fields.split(',').map(f => f.trim());
    let from = window.prompt('Export tasks created after (YYYY-MM-DD) or leave blank:', '');
    let to = window.prompt('Export tasks created before (YYYY-MM-DD) or leave blank:', '');
    let filtered = tasks;
    if (from) filtered = filtered.filter(t => t.createdAt >= from);
    if (to) filtered = filtered.filter(t => t.createdAt <= to);
    const data = filtered.map(t => {
      const obj = {};
      fields.forEach(f => obj[f] = t[f]);
      return obj;
    });
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    let fields = window.prompt('Enter fields to export (comma separated, e.g. id,text,completed,createdAt,dueDate,category,priority,subtasks):', 'id,text,completed,createdAt,dueDate,category,priority,subtasks');
    if (!fields) return;
    fields = fields.split(',').map(f => f.trim());
    let from = window.prompt('Export tasks created after (YYYY-MM-DD) or leave blank:', '');
    let to = window.prompt('Export tasks created before (YYYY-MM-DD) or leave blank:', '');
    let filtered = tasks;
    if (from) filtered = filtered.filter(t => t.createdAt >= from);
    if (to) filtered = filtered.filter(t => t.createdAt <= to);
    const csvRows = [fields];
    filtered.forEach(t => {
      csvRows.push(fields.map(f => {
        if (f === 'subtasks') return JSON.stringify(t[f] || []);
        if (typeof t[f] === 'string') return '"' + (t[f] || '').replace(/"/g, '""') + '"';
        return t[f];
      }));
    });
    const csvStr = csvRows.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvStr], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="home">
      <div className="container">
        <div className="export-import-buttons">
          <button className="btn btn-secondary" onClick={handleExportJSON}>Export JSON</button>
          <button className="btn btn-secondary" onClick={handleExportCSV}>Export CSV</button>
          <button className="btn btn-secondary" onClick={handleDownloadCSVTemplate}>CSV Template</button>
          <label className="btn btn-secondary import-label">
            Import
            <input type="file" accept=".json,.csv" style={{ display: 'none' }} onChange={handleImport} />
          </label>
          {importSummary && (
            <div className="import-summary">
              <strong>Import Summary:</strong><br />
              Imported: {importSummary.imported}, Failed: {importSummary.failed}
              {importSummary.details && importSummary.details.length > 0 && (
                <ul style={{ color: 'red', margin: 0, paddingLeft: 20 }}>
                  {importSummary.details.map((msg, i) => <li key={i}>{msg}</li>)}
                </ul>
              )}
              <button className="btn btn-danger" onClick={handleUndoImport} style={{ marginTop: 4 }}>Undo Import</button>
            </div>
          )}
        </div>
        <div className="header">
          <div className="header-top">
            <h2>My Tasks</h2>
            <button 
              className="load-api-btn"
              onClick={loadTasksFromAPI}
              disabled={isLoading}
            >
              <FaDownload className="btn-icon" />
              {isLoading ? 'Loading...' : 'Load from API'}
            </button>
          </div>
          <TaskStats 
            tasks={getFilteredTasks()}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
            deletedTasksCount={deletedTasksCount}
          />
        </div>
        <AddTask onAddTask={addTask} />
        <SearchBar 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onClearSearch={() => setSearchTerm('')}
        />
        <div className="filter-section">
          <div className="filter-header">
            <FaFilter className="filter-icon" />
            <h3>Filter Tasks</h3>
          </div>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({totalTasks})
            </button>
            <button 
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending ({pendingTasks})
            </button>
            <button 
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({completedTasks})
            </button>
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="filter-btn"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="filter-btn"
            >
              <option value="All">All Priorities</option>
              {PRIORITIES.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>
        <TaskList 
          tasks={getFilteredTasks()}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onEditTask={editTask}
          onReorder={reorderTasks}
        />
        {getFilteredTasks().length === 0 && (
          <div className="empty-state">
            <FaCheckCircle className="empty-icon" />
            <h3>No tasks found</h3>
            <p>Add a new task to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home; 