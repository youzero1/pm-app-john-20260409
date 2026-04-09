'use client';

import styles from './Dashboard.module.css';
import { Project } from '../types';
import ProjectCard from './ProjectCard';

interface DashboardProps {
  projects: Project[];
  onSelectProject: (id: string) => void;
}

export default function Dashboard({ projects, onSelectProject }: DashboardProps) {
  const totalTasks = projects.reduce((acc, p) => acc + p.tasks.length, 0);
  const doneTasks = projects.reduce(
    (acc, p) => acc + p.tasks.filter((t) => t.status === 'done').length,
    0
  );
  const inProgressTasks = projects.reduce(
    (acc, p) => acc + p.tasks.filter((t) => t.status === 'in-progress').length,
    0
  );
  const overallProgress = projects.length
    ? Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length)
    : 0;

  return (
    <div className={styles.dashboard}>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(99,102,241,0.15)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{projects.length}</span>
            <span className={styles.statLabel}>Active Projects</span>
          </div>
          <div className={styles.statTrend} style={{ color: '#10b981' }}>+12%</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(245,158,11,0.15)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{totalTasks}</span>
            <span className={styles.statLabel}>Total Tasks</span>
          </div>
          <div className={styles.statTrend} style={{ color: '#10b981' }}>+8%</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(16,185,129,0.15)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{doneTasks}</span>
            <span className={styles.statLabel}>Completed</span>
          </div>
          <div className={styles.statTrend} style={{ color: '#10b981' }}>+24%</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(59,130,246,0.15)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{inProgressTasks}</span>
            <span className={styles.statLabel}>In Progress</span>
          </div>
          <div className={styles.statTrend} style={{ color: '#f59e0b' }}>+5%</div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: 'rgba(139,92,246,0.15)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{overallProgress}%</span>
            <span className={styles.statLabel}>Overall Progress</span>
          </div>
          <div className={styles.statTrend} style={{ color: '#10b981' }}>+3%</div>
        </div>
      </div>

      <div className={styles.projectsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Active Projects</h2>
          <span className={styles.sectionBadge}>{projects.length} projects</span>
        </div>
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => onSelectProject(project.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
