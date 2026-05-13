import { jsx as _jsx } from "react/jsx-runtime";
import TodoItem from './TodoItem';
import styles from './TodoList.module.css';
export default function TodoList({ todos, onToggle, onDelete }) {
    if (todos.length === 0) {
        return (_jsx("div", { className: styles.empty, children: _jsx("p", { children: "No to do items yet" }) }));
    }
    return (_jsx("ul", { className: styles.list, children: todos.map(todo => (_jsx(TodoItem, { todo: todo, onToggle: onToggle, onDelete: onDelete }, todo.id))) }));
}
