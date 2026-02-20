import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { InjectionToken } from '@angular/core';
import { TaskService } from './app/tasks/tasks.service';
import { LoggingService } from './app/logging.service';


export const TaskServiceToken = new InjectionToken<TaskService>('tasks-service-token');
export const LoggingServiceToken = new InjectionToken<LoggingService>('logging-service-token');


bootstrapApplication(AppComponent, {
  providers: [
    { provide: TaskServiceToken, useClass: TaskService },
    { provide: LoggingServiceToken, useClass: LoggingService },
  ]
}).catch((err) => console.error(err));
