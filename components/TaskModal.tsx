'use client';

import { useState } from 'react';
import styles from './TaskModal.module.css';
import { Task, Member, TaskStatus, TaskPriority } from '../types';

interface TaskModalProps {
  task: Task;
  projectMembers: Member[];
  onClose: () => void;
  onUpdate: (task: Task) => void;
}

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'review', label: 'Review' },
  { value: 'done', label: 'Done' },
];

const priorityOptions: { value: TaskPriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

const statusColors: Record<TaskStatus, string> = {
  'todo': '#6b7280',
  'in-progress': '#3b82f6',
  'review': '#f59e0b',
  'done': '#10b981',
};

const priorityColors: Record<TaskPriority, string> = {
  'low': '#10b981',
  'medium': '#f59e0b',
  'high': '#ef4444',
};

export default function TaskModal({ task, projectMembers, onClose, onUpdate }: TaskModalProps) {
  const [editedTask, setEditedTask] = useState<Task>({ ...task });

  function handleSave() {
    onUpdate(editedTask);
  }

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setEditedTask((prev) => ({ ...prev, status: e.target.value as TaskStatus }));
  }

  function handlePriorityChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setEditedTask((prev) => ({ ...prev, priority: e.target.value as TaskPriority }));
  }

  function handleAssigneeChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const member = projectMembers.find((m) => m.id === e.target.value);
    if (member) setEditedTask((prev) => ({ ...prev, assignee: member }));
  }

  function handleProgressChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEditedTask((prev) => ({ ...prev, progress: parseInt(e.target.value, 10) }));
  }

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitleRow}>
            <span
              className={styles.statusDot}
              style={{ backgroundColor: statusColors[editedTask.status] }}
            />
            <h2 className={styles.modalTitle}>{editedTask.title}</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.fieldGroup}>
            <label className={styles.label}>Title</label>
            <input
              className={styles.input}
              type="text"
              value={editedTask.title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEditedTask((prev) => ({ ...prev, title: e.target.value }))
              }
            />
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              value={editedTask.description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setEditedTask((prev) => ({ ...prev, description: e.target.value }))
              }
              rows={3}
            />
          </div>

          <div className={styles.fieldsRow}>
            <div className={styles.fieldGroup}>
              <label className={styles.label}>Status</label>
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={editedTask.status}
                  onChange={handleStatusChange}
                  style={{ borderColor: statusColors[editedTask.status] }}
                >
                  {statusOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>Priority</label>
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={editedTask.priority}
                  onChange={handlePriorityChange}
                  style={{ borderColor: priorityColors[editedTask.priority] }}
                >
                  {priorityOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className={styles.fieldsRow}>
            <div className={styles.fieldGroup}>
              <label className={styles.label}>Assignee</label>
              <div className={styles.selectWrapper}>
                <select
                  className={styles.select}
                  value={editedTask.assignee.id}
                  onChange={handleAssigneeChange}
                >
                  {projectMembers.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.label}>Due Date</label>
              <input
                className={styles.input}
                type="date"
                value={editedTask.dueDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEditedTask((prev) => ({ ...prev, dueDate: e.target.value }))
                }
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.label}>Progress: {editedTask.progress}%</label>
            <input
              className={styles.rangeInput}
              type="range"
              min="0"
              max="100"
              value={editedTask.progress}
              onChange={handleProgressChange}
            />
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${editedTask.progress}%` }}
              />
            </div>
          </div>

          {editedTask.tags.length > 0 && (
            <div className={styles.fieldGroup}>
              <label className={styles.label}>Tags</label>
              <div className={styles.tagsRow}>
                {editedTask.tags.map((tag) => (
                  <span key={tag} className={styles.tagChip}>{tag}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={styles.modalFooter}>
          <button className={styles.cancelButton} onClick={onClose}>Cancel</button>
          <button className={styles.saveButton} onClick={handleSave}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}
