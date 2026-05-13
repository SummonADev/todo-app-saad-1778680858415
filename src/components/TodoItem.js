import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Check, X } from 'lucide-react';
import clsx from 'clsx';
import styles from './TodoItem.module.css';
export default function TodoItem({ todo, onToggle, onDelete }) {
    return (_jsxs("li", { className: styles.item, children: [_jsx("button", { onClick: () => onToggle(todo.id), className: clsx(styles.checkbox, todo.completed && styles.checked), "aria-label": todo.completed ? 'Mark as incomplete' : 'Mark as complete', children: todo.completed && _jsx(Check, { size: 16 }) }), _jsx("span", { className: clsx(styles.text, todo.completed && styles.completed), children: todo.text }), _jsx("button", { onClick: () => onDelete(todo.id), className: styles.deleteButton, "aria-label": "Delete to do", children: _jsx(X, { size: 18 }) })] }));
}
