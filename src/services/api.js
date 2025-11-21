import axios from 'axios';
import { API_BASE_URL } from '../config/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions
export const apiService = {
  // Fetch todos from mock API
  async fetchTodos() {
    try {
      // DummyJSON returns todos in a 'todos' array
      const response = await api.get('/todos?limit=10');
      return response.data.todos.map(todo => ({
        id: todo.id,
        text: todo.todo,
        completed: todo.completed,
        createdAt: new Date().toISOString(),
        isFromAPI: true
      }));
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw new Error('Failed to fetch tasks from API');
    }
  },

  // Create a new todo (simulated)
  async createTodo(title) {
    try {
      const response = await api.post('/todos/add', {
        todo: title,
        completed: false,
        userId: 1
      });
      return {
        id: response.data.id,
        text: response.data.todo,
        completed: response.data.completed,
        createdAt: new Date().toISOString(),
        isFromAPI: true
      };
    } catch (error) {
      console.error('Error creating todo:', error);
      throw new Error('Failed to create task via API');
    }
  },

  // Update a todo (simulated)
  async updateTodo(id, updates) {
    try {
      const response = await api.put(`/todos/${id}`, updates);
      return {
        id: response.data.id,
        text: response.data.todo,
        completed: response.data.completed,
        createdAt: new Date().toISOString(),
        isFromAPI: true
      };
    } catch (error) {
      console.error('Error updating todo:', error);
      throw new Error('Failed to update task via API');
    }
  },

  // Delete a todo (simulated)
  async deleteTodo(id) {
    try {
      await api.delete(`/todos/${id}`);
      return true;
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw new Error('Failed to delete task via API');
    }
  }
};

export default apiService; 