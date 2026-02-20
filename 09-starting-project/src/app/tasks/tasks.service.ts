import { inject, Injectable, signal } from "@angular/core";
import { Task, TaskStatus } from "./task.model";
import { LoggingService } from "../logging.service";
import { LoggingServiceToken } from "../../main";

// @Injectable({
//   providedIn: 'root'
// })
export class TaskService {
  private loggingService = inject(LoggingServiceToken);

  private tasks = signal<Task[]>([]);

  allTasks = this.tasks.asReadonly();

  addTask(taskData: { title: string, description: string}) {
    const newTask: Task = {
      ...taskData,
      id: new Date().getTime().toString(),
      status: 'OPEN'
    };
    this.tasks.update((oldTasks) => [...oldTasks, newTask]);

    this.loggingService.log(`Added new task: ${taskData.title}`);
  }

  updateTaskStatus(taskId: string, newStatus: TaskStatus) {
    this.tasks.update((oldTasks) =>
      oldTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );

    this.loggingService.log(`Updated task ${taskId} status to ${newStatus}`);
  }
}
