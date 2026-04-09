'use client';

import styles from './TaskCard.module.css';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

const priorityColors: Record<string, string> = {
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
};

const priorityBg: Record<string, string> = {
  low: 'rgba(16,185,129,0.12)',
  medium: 'rgba(245,158,11,0.12)',
  high: 'rgba(239,68,68,0.12)',
};

export default function TaskCard({ task, onClick }: TaskCardProps) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.cardHeader}>
        <span
          className={styles.priorityBadge}
          style={{
            color: priorityColors[task.priority],
            backgroundColor: priorityBg[task.priority],
          }}
        >
          {task.priority}
        </span>
        {task.tags.length > 0 && (
          <span className={styles.tag}>{task.tags[0]}</span>
        )}
      </div>

      <h4 className={styles.title}>{task.title}</h4>

      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}

      {task.progress > 0 && task.progress < 100 && (
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${task.progress}%` }}
          />
        </div>
      )}

      <div className={styles.cardFooter}>
        <div
          className={styles.assigneeAvatar}
          style={{ backgroundColor: task.assignee.color }}
          title={task.assignee.name}
        >
          {task.assignee.avatar}
        </div>
        <span className={styles.dueDate}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {task.dueDate}
        </span>
      </div>
    </div>
  );
}
