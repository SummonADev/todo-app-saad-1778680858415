import { Trash2 } from 'lucide-react';
import styles from './TodoStats.module.css';

type TodoStatsProps = {
  stats: {
    total: number;
    completed: number;
    active: number;
  };
  onClearCompleted: () => void;
};

export default function TodoStats({ stats, onClearCompleted }: TodoStatsProps) {
  const completionPercentage = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.label}>Total</span>
          <span className={styles.value}>{stats.total}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>Active</span>
          <span className={styles.value}>{stats.active}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>Completed</span>
          <span className={styles.value}>{stats.completed}</span>
        </div>
      </div>
      
      <div className={styles.progress}>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill}
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
        <span className={styles.progressText}>{completionPercentage}% complete</span>
      </div>

      {stats.completed > 0 && (
        <button 
          onClick={onClearCompleted}
          className={styles.clearButton}
        >
          <Trash2 size={16} />
          <span>Clear completed</span>
        </button>
      )}
    </div>
  );
}