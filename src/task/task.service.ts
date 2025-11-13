import { Injectable } from '@nestjs/common';

@Injectable()
export class TaskService {
  tasks = [
    {
      id: 1,
      title: 'Hello',
      isCompleted: false,
    },
    {
      id: 2,
      title: 'Hi',
      isCompleted: true,
    },
  ];

  getAllTasks() {
    return this.tasks;
  }

  createTask(title: string) {
    let newTask = {
      id: this.tasks.length + 1,
      title: title,
      isCompleted: false,
    };

    this.tasks.push(newTask);
    return newTask;
  }
}
