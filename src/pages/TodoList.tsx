import { useState } from 'react';
import { useImmer } from 'use-immer';
import { v4 as uuidv4 } from 'uuid';

interface Todo {
  text: string;
  completed: boolean;
}

interface TodoState {
  [key: string]: Todo;
}

export default function TodoList() {
  const [newTodo, setNewTodo] = useState('');
  const [todos, updateTodos] = useImmer<TodoState>({
    '123123123': {text: 'Learn React with useImmer', completed: false},
    '456465456': {text: 'Build a todo app', completed: true},
  });

  const addTodo = () => {
    if (newTodo.trim()) {
      updateTodos(draft => {
        draft[uuidv4()] = {
          text: newTodo.trim(),
          completed: false,
        };
      });
      setNewTodo('');
    }
  };

  const toggleTodo = (id: string) => {
    updateTodos(draft => {
      draft[id].completed = !draft[id].completed;
    });
  };

  return (
    <div style={{maxWidth: '600px', margin: '0 auto', padding: '20px'}}>
      <h1>Simple Todo List</h1>

      <div style={{marginBottom: '20px', display: 'flex', gap: '8px'}}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a new todo..."
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Add
        </button>
      </div>

      <div style={{marginBottom: '20px'}}>
        <h3>Todos</h3>
        {Object.entries(todos).map(([id, todo]) => (
          <TodoItem
            key={id}
            todo={todo}
            onToggle={() => toggleTodo(id)}
          />
        ))}
      </div>


    </div>
  );
}

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
}

function TodoItem({todo, onToggle}: TodoItemProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px',
        margin: '8px 0',
        border: '1px solid #e0e0e0',
        borderRadius: '4px',
        backgroundColor: todo.completed ? '#f0f8f0' : 'white',
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={onToggle}
        style={{marginRight: '12px', transform: 'scale(1.2)'}}
      />

      <span
        style={{
          flex: 1,
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? '#666' : 'black',
          fontSize: '16px',
        }}
      >
        {todo.text}
      </span>
    </div>
  );
}
