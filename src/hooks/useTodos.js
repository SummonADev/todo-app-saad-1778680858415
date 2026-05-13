import { useState, useEffect } from 'react';
const STORAGE_KEY = 'todos';
export function useTodos() {
    const [todos, setTodos] = useState(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                return JSON.parse(stored).map((todo) => ({
                    ...todo,
                    createdAt: new Date(todo.createdAt)
                }));
            }
            catch {
                return [];
            }
        }
        return [];
    });
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);
    const addTodo = (text) => {
        const newTodo = {
            id: crypto.randomUUID(),
            text,
            completed: false,
            createdAt: new Date()
        };
        setTodos(prev => [newTodo, ...prev]);
    };
    const toggleTodo = (id) => {
        setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
    };
    const deleteTodo = (id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };
    const clearCompleted = () => {
        setTodos(prev => prev.filter(todo => !todo.completed));
    };
    return {
        todos,
        addTodo,
        toggleTodo,
        deleteTodo,
        clearCompleted
    };
}
