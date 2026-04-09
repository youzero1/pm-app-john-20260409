export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Member {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: Member;
  dueDate: string;
  tags: string[];
  progress: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  progress: number;
  tasks: Task[];
  members: Member[];
  dueDate: string;
}

export interface Column {
  id: TaskStatus;
  title: string;
  color: string;
}
