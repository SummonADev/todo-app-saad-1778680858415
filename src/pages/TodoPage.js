import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useMemo } from 'react';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilter from '@/components/TodoFilter';
import TodoStats from '@/components/TodoStats';
import { useTodos } from '@/hooks/useTodos';
import styles from './TodoPage.module.css';
export default function TodoPage() {
    const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos();
    const [filter, setFilter] = useState('all');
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
    return (_jsx("div", { className: styles.container, children: _jsxs("div", { className: styles.wrapper, children: [_jsxs("header", { className: styles.header, children: [_jsx("h1", { className: styles.title, children: "To Do" }), _jsx("p", { className: styles.subtitle, children: "Keep track of your tasks" })] }), _jsx(TodoInput, { onAdd: addTodo }), _jsx(TodoFilter, { currentFilter: filter, onFilterChange: setFilter, itemCount: stats.active }), _jsx(TodoList, { todos: filteredTodos, onToggle: toggleTodo, onDelete: deleteTodo }), stats.total > 0 && (_jsx(TodoStats, { stats: stats, onClearCompleted: clearCompleted }))] }) }));
}
