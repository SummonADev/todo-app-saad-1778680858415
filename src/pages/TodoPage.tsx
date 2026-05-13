import { useState, useMemo } from 'react';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilter from '@/components/TodoFilter';
import TodoStats from '@/components/TodoStats';
import { useTodos } from '@/hooks/useTodos';
import { FilterType } from '@/types';
import styles from './TodoPage.module.css';

export default function TodoPage() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <h1 className={styles.title}>To Do</h1>
          <p className={styles.subtitle}>Keep track of your tasks</p>
        </header>

        <TodoInput onAdd={addTodo} />
        
        <TodoFilter 
          currentFilter={filter} 
          onFilterChange={setFilter}
          itemCount={stats.active}
        />

        <TodoList 
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {stats.total > 0 && (
          <TodoStats 
            stats={stats}
            onClearCompleted={clearCompleted}
          />
        )}
      </div>
    </div>
  );
}