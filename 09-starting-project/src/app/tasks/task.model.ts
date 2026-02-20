import { InjectionToken, Provider } from "@angular/core";

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';


type TaskStatusOptionsInfo = {
  value: 'open' | 'in-progress' | 'done',
  taskStatus: TaskStatus,
  text: string
}[];

export const TASK_STATUS_OPTIONS = new InjectionToken<TaskStatusOptionsInfo>('task-status-options');
export const TaskStatusOptions: TaskStatusOptionsInfo = [
  { value: 'open', taskStatus: 'OPEN', text: 'Open' },
  { value: 'in-progress', taskStatus: 'IN_PROGRESS', text: 'In Progress' },
  { value: 'done', taskStatus: 'DONE', text: 'Done' }
];
export const taskStatusOptionsProvider: Provider = {
  provide: TASK_STATUS_OPTIONS,
  useValue: TaskStatusOptions
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
