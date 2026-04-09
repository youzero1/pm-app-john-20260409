'use client';

import { useState } from 'react';
import styles from './ProjectBoard.module.css';
import { Project, Task, TaskStatus, Column } from '../types';
import { columns } from '../data/mockData';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';

interface ProjectBoardProps {
  project: Project;
  onUpdateProject: (updated: Project) => void;
}

export default function ProjectBoard({ project, onUpdateProject }: ProjectBoardProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showAddTask, setShowAddTask] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');

  function getTasksByStatus(status: TaskStatus): Task[] {
    return project.tasks.filter((t) => t.status === status);
  }

  function handleTaskClick(task: Task) {
    setSelectedTask(task);
  }

  function handleCloseModal() {
    setSelectedTask(null);
  }

  function handleUpdateTask(updatedTask: Task) {
    const updatedTasks = project.tasks.map((t) =>
      t.id === updatedTask.id ? updatedTask : t
    );
    const doneCount = updatedTasks.filter((t) => t.status === 'done').length;
    const progress = updatedTasks.length > 0 ? Math.round((doneCount / updatedTasks.length) * 100) : 0;
    onUpdateProject({ ...project, tasks: updatedTasks, progress });
    setSelectedTask(null);
  }

  function handleAddTask(status: TaskStatus) {
    if (!newTaskTitle.trim()) {
      setShowAddTask(null);
      return;
    }
    const newTask: Task = {
      id: `t${Date.now()}`,
      title: newTaskTitle.trim(),
      description: '',
      status,
      priority: 'medium',
      assignee: project.members[0],
      dueDate: new Date().toISOString().split('T')[0],
      tags: [],
      progress: 0,
    };
    const updatedTasks = [...project.tasks, newTask];
    const doneCount = updatedTasks.filter((t) => t.status === 'done').length;
    const progress = Math.round((doneCount / updatedTasks.length) * 100);
    onUpdateProject({ ...project, tasks: updatedTasks, progress });
    setNewTaskTitle('');
    setShowAddTask(null);
  }

  return (
    <div className={styles.board}>
      <div className={styles.boardHeader}>
        <div className={styles.projectInfo}>
          <div className={styles.projectColorDot} style={{ backgroundColor: project.color }} />
          <p className={styles.projectDescription}>{project.description}</p>
        </div>
        <div className={styles.boardActions}>
          <div className={styles.memberStack}>
            {project.members.map((m) => (
              <div
                key={m.id}
                className={styles.memberAvatar}
                style={{ backgroundColor: m.color }}
                title={m.name}
              >
                {m.avatar}
              </div>
            ))}
          </div>
          <span className={styles.taskCount}>{project.tasks.length} tasks</span>
          <div className={styles.progressBadge}>
            <span>{project.progress}%</span>
          </div>
        </div>
      </div>

      <div className={styles.columns}>
        {columns.map((col: Column) => {
          const tasks = getTasksByStatus(col.id);
          return (
            <div key={col.id} className={styles.column}>
              <div className={styles.columnHeader}>
                <div className={styles.columnTitle}>
                  <span className={styles.columnDot} style={{ backgroundColor: col.color }} />
                  <span className={styles.columnName}>{col.title}</span>
                  <span className={styles.columnCount}>{tasks.length}</span>
                </div>
                <button
                  className={styles.addTaskBtn}
                  onClick={() => {
                    setShowAddTask(col.id);
                    setNewTaskTitle('');
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
              </div>

              <div className={styles.taskList}>
                {tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onClick={() => handleTaskClick(task)}
                  />
                ))}

                {showAddTask === col.id && (
                  <div className={styles.addTaskForm}>
                    <input
                      className={styles.addTaskInput}
                      type="text"
                      placeholder="Task title..."
                      value={newTaskTitle}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTaskTitle(e.target.value)}
                      onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === 'Enter') handleAddTask(col.id);
                        if (e.key === 'Escape') setShowAddTask(null);
                      }}
                      autoFocus
                    />
                    <div className={styles.addTaskActions}>
                      <button
                        className={styles.confirmBtn}
                        onClick={() => handleAddTask(col.id)}
                      >
                        Add
                      </button>
                      <button
                        className={styles.cancelBtn}
                        onClick={() => setShowAddTask(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          projectMembers={project.members}
          onClose={handleCloseModal}
          onUpdate={handleUpdateTask}
        />
      )}
    </div>
  );
}
