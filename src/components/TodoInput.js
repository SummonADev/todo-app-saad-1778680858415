import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Plus } from 'lucide-react';
import styles from './TodoInput.module.css';
export default function TodoInput({ onAdd }) {
    const [text, setText] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedText = text.trim();
        if (trimmedText) {
            onAdd(trimmedText);
            setText('');
        }
    };
    return (_jsxs("form", { className: styles.form, onSubmit: handleSubmit, children: [_jsx("input", { type: "text", value: text, onChange: (e) => setText(e.target.value), placeholder: "Add a new to do item...", className: styles.input }), _jsxs("button", { type: "submit", className: styles.button, disabled: !text.trim(), children: [_jsx(Plus, { size: 20 }), _jsx("span", { children: "Add" })] })] }));
}
