'use client';

import styles from './ProjectCard.module.css';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const todoCount = project.tasks.filter((t) => t.status === 'todo').length;
  const inProgressCount = project.tasks.filter((t) => t.status === 'in-progress').length;
  const doneCount = project.tasks.filter((t) => t.status === 'done').length;

  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.cardTop}>
        <div className={styles.colorBar} style={{ backgroundColor: project.color }} />
        <div className={styles.cardHeader}>
          <h3 className={styles.projectName}>{project.name}</h3>
          <span className={styles.dueDate}>Due {project.dueDate}</span>
        </div>
        <p className={styles.description}>{project.description}</p>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressHeader}>
          <span className={styles.progressLabel}>Progress</span>
          <span className={styles.progressValue}>{project.progress}%</span>
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${project.progress}%`, backgroundColor: project.color }}
          />
        </div>
      </div>

      <div className={styles.taskStats}>
        <div className={styles.taskStat}>
          <span className={styles.taskStatDot} style={{ backgroundColor: '#6b7280' }} />
          <span className={styles.taskStatLabel}>Todo</span>
          <span className={styles.taskStatValue}>{todoCount}</span>
        </div>
        <div className={styles.taskStat}>
          <span className={styles.taskStatDot} style={{ backgroundColor: '#3b82f6' }} />
          <span className={styles.taskStatLabel}>In Progress</span>
          <span className={styles.taskStatValue}>{inProgressCount}</span>
        </div>
        <div className={styles.taskStat}>
          <span className={styles.taskStatDot} style={{ backgroundColor: '#10b981' }} />
          <span className={styles.taskStatLabel}>Done</span>
          <span className={styles.taskStatValue}>{doneCount}</span>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.members}>
          {project.members.slice(0, 4).map((member) => (
            <div
              key={member.id}
              className={styles.memberAvatar}
              style={{ backgroundColor: member.color }}
              title={member.name}
            >
              {member.avatar}
            </div>
          ))}
          {project.members.length > 4 && (
            <div className={styles.memberMore}>+{project.members.length - 4}</div>
          )}
        </div>
        <span className={styles.tasksCount}>{project.tasks.length} tasks</span>
      </div>
    </div>
  );
}
