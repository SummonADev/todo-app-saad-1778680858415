import { FilterType } from '@/types';
import clsx from 'clsx';
import styles from './TodoFilter.module.css';

type TodoFilterProps = {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  itemCount: number;
};

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function TodoFilter({ currentFilter, onFilterChange, itemCount }: TodoFilterProps) {
  return (
    <div className={styles.container}>
      <span className={styles.count}>
        {itemCount} {itemCount === 1 ? 'item' : 'items'} left
      </span>
      <div className={styles.filters}>
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={clsx(
              styles.filterButton,
              currentFilter === filter.value && styles.active
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}