import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Trash2 } from 'lucide-react';
import styles from './TodoStats.module.css';
export default function TodoStats({ stats, onClearCompleted }) {
    const completionPercentage = stats.total > 0
        ? Math.round((stats.completed / stats.total) * 100)
        : 0;
    return (_jsxs("div", { className: styles.container, children: [_jsxs("div", { className: styles.stats, children: [_jsxs("div", { className: styles.stat, children: [_jsx("span", { className: styles.label, children: "Total" }), _jsx("span", { className: styles.value, children: stats.total })] }), _jsxs("div", { className: styles.stat, children: [_jsx("span", { className: styles.label, children: "Active" }), _jsx("span", { className: styles.value, children: stats.active })] }), _jsxs("div", { className: styles.stat, children: [_jsx("span", { className: styles.label, children: "Completed" }), _jsx("span", { className: styles.value, children: stats.completed })] })] }), _jsxs("div", { className: styles.progress, children: [_jsx("div", { className: styles.progressBar, children: _jsx("div", { className: styles.progressFill, style: { width: `${completionPercentage}%` } }) }), _jsxs("span", { className: styles.progressText, children: [completionPercentage, "% complete"] })] }), stats.completed > 0 && (_jsxs("button", { onClick: onClearCompleted, className: styles.clearButton, children: [_jsx(Trash2, { size: 16 }), _jsx("span", { children: "Clear completed" })] }))] }));
}
