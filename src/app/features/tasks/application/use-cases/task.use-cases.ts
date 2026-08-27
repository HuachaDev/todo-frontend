import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { TaskRepositoryPort } from '../../domain/ports/task-repository.port';
import { CreateTaskPayload, Task, UpdateTaskPayload } from '../../domain/models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskUseCases {
  private readonly repository = inject(TaskRepositoryPort);

  listMine(): Observable<Task[]> {
    return this.repository.list();
  }

  create(payload: CreateTaskPayload): Observable<Task> {
    return this.repository.create(payload);
  }

  update(id: number, payload: UpdateTaskPayload): Observable<Task> {
    return this.repository.update(id, payload);
  }

  remove(id: number): Observable<void> {
    return this.repository.remove(id);
  }

  toggleComplete(task: Task): Observable<Task> {
    return this.repository.update(task.id, { completed: !task.completed });
  }
}
