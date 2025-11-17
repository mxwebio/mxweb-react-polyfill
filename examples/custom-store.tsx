/**
 * Example 3: Custom External Store
 * 
 * This example demonstrates how to create a custom external store
 * and use it with useSyncExternalStore polyfill.
 */

import React from 'react';
import { useSyncExternalStore } from '@mxweb/react-polyfill';

// Generic Store Implementation
class Store<T> {
  private listeners = new Set<() => void>();
  private value: T;

  constructor(initialValue: T) {
    this.value = initialValue;
  }

  subscribe = (callback: () => void) => {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  };

  getSnapshot = () => {
    return this.value;
  };

  setValue = (newValue: T | ((prev: T) => T)) => {
    const nextValue = typeof newValue === 'function' 
      ? (newValue as (prev: T) => T)(this.value)
      : newValue;
    
    if (!Object.is(this.value, nextValue)) {
      this.value = nextValue;
      this.listeners.forEach(listener => listener());
    }
  };
}

// Example 1: Counter Store
const counterStore = new Store(0);

export function CounterExample() {
  const count = useSyncExternalStore(
    counterStore.subscribe,
    counterStore.getSnapshot,
    () => 0
  );

  return (
    <div style={{ padding: '20px', background: '#f0f0f0', borderRadius: '8px' }}>
      <h2>Counter Store</h2>
      <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{count}</p>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={() => counterStore.setValue(c => c + 1)}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          Increment
        </button>
        <button
          onClick={() => counterStore.setValue(c => c - 1)}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          Decrement
        </button>
        <button
          onClick={() => counterStore.setValue(0)}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

// Example 2: Theme Store
type Theme = 'light' | 'dark';

const themeStore = new Store<Theme>('light');

export function ThemeExample() {
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    () => 'light'
  );

  const isDark = theme === 'dark';

  return (
    <div
      style={{
        padding: '20px',
        background: isDark ? '#1a1a1a' : '#ffffff',
        color: isDark ? '#ffffff' : '#000000',
        borderRadius: '8px',
        transition: 'all 0.3s ease',
      }}
    >
      <h2>Theme Store</h2>
      <p>Current theme: {theme}</p>
      <button
        onClick={() => themeStore.setValue(isDark ? 'light' : 'dark')}
        style={{
          padding: '10px 20px',
          cursor: 'pointer',
          background: isDark ? '#ffffff' : '#1a1a1a',
          color: isDark ? '#000000' : '#ffffff',
          border: 'none',
          borderRadius: '4px',
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

// Example 3: Todo Store
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

class TodoStore extends Store<Todo[]> {
  addTodo(text: string) {
    this.setValue(todos => [
      ...todos,
      { id: Date.now(), text, completed: false }
    ]);
  }

  toggleTodo(id: number) {
    this.setValue(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  removeTodo(id: number) {
    this.setValue(todos => todos.filter(todo => todo.id !== id));
  }
}

const todoStore = new TodoStore([]);

export function TodoExample() {
  const todos = useSyncExternalStore(
    todoStore.subscribe,
    todoStore.getSnapshot,
    () => []
  );

  const [input, setInput] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      todoStore.addTodo(input.trim());
      setInput('');
    }
  };

  return (
    <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
      <h2>Todo Store</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo..."
          style={{ padding: '10px', width: '300px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Add
        </button>
      </form>

      <div>
        {todos.length === 0 ? (
          <p style={{ color: '#666' }}>No todos yet. Add one above!</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {todos.map(todo => (
              <li
                key={todo.id}
                style={{
                  padding: '10px',
                  marginBottom: '8px',
                  background: 'white',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => todoStore.toggleTodo(todo.id)}
                    style={{ marginRight: '10px' }}
                  />
                  <span
                    style={{
                      textDecoration: todo.completed ? 'line-through' : 'none',
                      color: todo.completed ? '#999' : '#000',
                    }}
                  >
                    {todo.text}
                  </span>
                </label>
                <button
                  onClick={() => todoStore.removeTodo(todo.id)}
                  style={{
                    padding: '5px 10px',
                    cursor: 'pointer',
                    background: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// App component
export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Custom Store Examples</h1>
      
      <section style={{ marginBottom: '40px' }}>
        <CounterExample />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <ThemeExample />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <TodoExample />
      </section>
    </div>
  );
}
