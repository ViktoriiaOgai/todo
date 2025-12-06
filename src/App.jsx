import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import './index.css';

import TaskList from './components/TaskList';
import NewTaskForm from './components/NewTaskForm';
import Footer from './components/Footer';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  // ---------------------------
  // ADD TASK
  // ---------------------------
  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      description: text,
      completed: false,
      created: new Date(),
    };

    setTasks((prev) => [...prev, newTask]);
  };

  // ---------------------------
  // DELETE TASK
  // ---------------------------
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // ---------------------------
  // TOGGLE COMPLETED
  // ---------------------------
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  // ---------------------------
  // EDIT TASK
  // ---------------------------
  const editTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, description: newText } : t)),
    );
  };

  // ---------------------------
  // FILTER
  // ---------------------------
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // all
  });

  // COUNT LEFT
  const itemsLeft = tasks.filter((t) => !t.completed).length;

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>

        <NewTaskForm addTask={addTask} />
      </header>

      <section className="main">
        <TaskList
          tasks={filteredTasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          editTask={editTask}
          formatDate={formatDistanceToNow}
        />

        <Footer
          itemsLeft={itemsLeft}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
      </section>
    </section>
  );
}
