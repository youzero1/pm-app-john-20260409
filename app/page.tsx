'use client';

import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';
import ProjectBoard from '../components/ProjectBoard';
import styles from './page.module.css';
import { initialProjects } from '../data/mockData';
import { Project } from '../types';

export default function Home() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const selectedProject = projects.find((p) => p.id === selectedProjectId) || null;

  function handleSelectProject(id: string) {
    setSelectedProjectId(id);
    setActiveView('board');
  }

  function handleUpdateProject(updated: Project) {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }

  return (
    <div className={styles.appContainer}>
      <Sidebar
        projects={projects}
        activeView={activeView}
        selectedProjectId={selectedProjectId}
        onSelectView={setActiveView}
        onSelectProject={handleSelectProject}
        isOpen={sidebarOpen}
      />
      <div className={styles.mainContent} style={{ marginLeft: sidebarOpen ? 'var(--sidebar-width)' : '0' }}>
        <Header
          title={activeView === 'board' && selectedProject ? selectedProject.name : 'Dashboard'}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        />
        <div className={styles.content}>
          {activeView === 'dashboard' && (
            <Dashboard
              projects={projects}
              onSelectProject={handleSelectProject}
            />
          )}
          {activeView === 'board' && selectedProject && (
            <ProjectBoard
              project={selectedProject}
              onUpdateProject={handleUpdateProject}
            />
          )}
          {activeView === 'board' && !selectedProject && (
            <Dashboard
              projects={projects}
              onSelectProject={handleSelectProject}
            />
          )}
        </div>
      </div>
    </div>
  );
}
