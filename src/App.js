import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  // 1. Khởi tạo State
  const [todos, setTodos] = useState([
    { id: 1, task: 'Go to supermarket', isDone: false },
    { id: 2, task: 'Do my homework', isDone: true },
  ]);
  const [filter, setFilter] = useState('all'); // all | done | in-progress
  const [searchQuery, setSearchQuery] = useState('');
  
  // State quản lý Modal
  const [modalMode, setModalMode] = useState(null); // 'create' | 'update' | null
  const [editingTodo, setEditingTodo] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState(false);
  
  const inputRef = useRef(null);

  // Auto focus khi mở modal
  useEffect(() => {
    if (modalMode && inputRef.current) {
      inputRef.current.focus();
    }
  }, [modalMode]);

  // 2. Các hàm xử lý Logic
  const handleToggle = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, isDone: !t.isDone } : t));
  };

  const handleOpenCreate = () => {
    setModalMode('create');
    setInputValue('');
    setError(false);
  };

  const handleOpenUpdate = (todo) => {
    setModalMode('update');
    setEditingTodo(todo);
    setInputValue(todo.task);
    setError(false);
  };

  const handleSave = () => {
    if (!inputValue.trim()) {
      setError(true);
      return;
    }

    if (modalMode === 'create') {
      const newTodo = { id: Date.now(), task: inputValue, isDone: false };
      setTodos([...todos, newTodo]);
    } else if (modalMode === 'update') {
      if (inputValue !== editingTodo.task) {
        setTodos(todos.map(t => t.id === editingTodo.id ? { ...t, task: inputValue } : t));
      }
    }
    setModalMode(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      setTodos(todos.filter(t => t.id !== id));
    }
  };

  // 3. Logic Lọc và Tìm kiếm
  const displayTodos = todos.filter(todo => {
    const matchesFilter = filter === 'all' ? true : (filter === 'done' ? todo.isDone : !todo.isDone);
    const matchesSearch = todo.task.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="app-container">
      <h1>TODO LIST</h1>
      
      <div className="top-bar">
        <input 
          className="search-input"
          placeholder="Input search key" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="btn-create" onClick={handleOpenCreate}>Create</button>
      </div>

      <div className="filter-bar">
        {['all', 'done', 'in-progress'].map(type => (
          <button 
            key={type}
            className={filter === type ? 'btn-filter active' : 'btn-filter'}
            onClick={() => setFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
<div className="todo-list">
        {displayTodos.length > 0 ? displayTodos.map(todo => (
          <div key={todo.id} className="todo-item">
            <span 
              className={todo.isDone ? 'task-name done' : 'task-name'}
              onClick={() => handleToggle(todo.id)}
            >
              {todo.task}
            </span>
            <div className="actions">
              <button onClick={() => handleDelete(todo.id)}>🗑️</button>
              <button onClick={() => handleOpenUpdate(todo)}>📝</button>
            </div>
          </div>
        )) : <p className="no-result">No search found</p>}
      </div>

      {/* Modal dùng chung cho Create và Update */}
      {modalMode && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{modalMode === 'create' ? 'Create new todo' : 'Update todo'}</h3>
            <input 
              ref={inputRef}
              className={error ? 'input-error' : ''}
              value={inputValue}
              onChange={(e) => {setInputValue(e.target.value); setError(false);}}
            />
            {error && <p className="error-msg">Please enter todo name!!</p>}
            <div className="modal-btns">
              <button onClick={handleSave}>{modalMode === 'create' ? 'Create' : 'Save'}</button>
              <button onClick={() => setModalMode(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;