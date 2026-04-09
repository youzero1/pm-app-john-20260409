'use client';

import styles from './Sidebar.module.css';
import { Project } from '../types';

interface SidebarProps {
  projects: Project[];
  activeView: string;
  selectedProjectId: string | null;
  onSelectView: (view: string) => void;
  onSelectProject: (id: string) => void;
  isOpen: boolean;
}

export default function Sidebar({
  projects,
  activeView,
  selectedProjectId,
  onSelectView,
  onSelectProject,
  isOpen,
}: SidebarProps) {
  if (!isOpen) return null;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="9" height="9" rx="2" fill="#6366f1" />
            <rect x="13" y="2" width="9" height="9" rx="2" fill="#8b5cf6" opacity="0.7" />
            <rect x="2" y="13" width="9" height="9" rx="2" fill="#8b5cf6" opacity="0.7" />
            <rect x="13" y="13" width="9" height="9" rx="2" fill="#6366f1" opacity="0.5" />
          </svg>
        </div>
        <span className={styles.logoText}>ProjectHub</span>
      </div>

      <nav className={styles.nav}>
        <div className={styles.navSection}>
          <span className={styles.navSectionTitle}>Main Menu</span>
          <button
            className={`${styles.navItem} ${activeView === 'dashboard' ? styles.active : ''}`}
            onClick={() => onSelectView('dashboard')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>Dashboard</span>
          </button>
          <button
            className={`${styles.navItem} ${activeView === 'analytics' ? styles.active : ''}`}
            onClick={() => onSelectView('analytics')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            <span>Analytics</span>
          </button>
          <button
            className={`${styles.navItem} ${activeView === 'team' ? styles.active : ''}`}
            onClick={() => onSelectView('team')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Team</span>
          </button>
        </div>

        <div className={styles.navSection}>
          <span className={styles.navSectionTitle}>Projects</span>
          {projects.map((project) => (
            <button
              key={project.id}
              className={`${styles.navItem} ${selectedProjectId === project.id && activeView === 'board' ? styles.active : ''}`}
              onClick={() => onSelectProject(project.id)}
            >
              <span className={styles.projectDot} style={{ backgroundColor: project.color }} />
              <span className={styles.projectName}>{project.name}</span>
              <span className={styles.projectProgress}>{project.progress}%</span>
            </button>
          ))}
        </div>
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.userAvatar}>AJ</div>
        <div className={styles.userInfo}>
          <span className={styles.userName}>Alice Johnson</span>
          <span className={styles.userRole}>Project Manager</span>
        </div>
        <button className={styles.settingsBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
