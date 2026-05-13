import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import clsx from 'clsx';
import styles from './TodoFilter.module.css';
const filters = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
];
export default function TodoFilter({ currentFilter, onFilterChange, itemCount }) {
    return (_jsxs("div", { className: styles.container, children: [_jsxs("span", { className: styles.count, children: [itemCount, " ", itemCount === 1 ? 'item' : 'items', " left"] }), _jsx("div", { className: styles.filters, children: filters.map(filter => (_jsx("button", { onClick: () => onFilterChange(filter.value), className: clsx(styles.filterButton, currentFilter === filter.value && styles.active), children: filter.label }, filter.value))) })] }));
}
