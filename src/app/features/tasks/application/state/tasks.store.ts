import { Injectable, computed, inject, signal } from '@angular/core';
import { finalize, tap } from 'rxjs';

import { TaskUseCases } from '../use-cases/task.use-cases';
import { CreateTaskPayload, Task, UpdateTaskPayload } from '../../domain/models/task.model';

export type TaskFilter = 'all' | 'pending' | 'completed';

@Injectable({ providedIn: 'root' })
export class TasksStore {
  private readonly taskUseCases = inject(TaskUseCases);

  private readonly _tasks = signal<Task[]>([]);
  private readonly _loading = signal(false);
  private readonly _filter = signal<TaskFilter>('all');

  readonly tasks = this._tasks.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly filter = this._filter.asReadonly();

  readonly filteredTasks = computed(() => {
    const filter = this._filter();
    const tasks = this._tasks();
    if (filter === 'pending') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  });

  readonly pendingCount = computed(() => this._tasks().filter((t) => !t.completed).length);

  setFilter(filter: TaskFilter): void {
    this._filter.set(filter);
  }

  loadAll(): void {
    this._loading.set(true);
    this.taskUseCases
      .listMine()
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe((tasks) => this._tasks.set(tasks));
  }

  create(payload: CreateTaskPayload) {
    return this.taskUseCases.create(payload).pipe(
      tap((task) => this._tasks.update((tasks) => [task, ...tasks])),
    );
  }

  update(id: number, payload: UpdateTaskPayload) {
    return this.taskUseCases.update(id, payload).pipe(
      tap((updated) => this.replaceInState(updated)),
    );
  }

  remove(id: number) {
    const snapshot = this._tasks();
    this._tasks.update((tasks) => tasks.filter((t) => t.id !== id)); 
    return this.taskUseCases.remove(id).pipe(
      tap({
        error: () => this._tasks.set(snapshot), 
      }),
    );
  }

  toggleComplete(task: Task) {
    const snapshot = this._tasks();
    this._tasks.update((tasks) =>
      tasks.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)),
    );
    return this.taskUseCases.toggleComplete(task).pipe(
      tap({
        next: (updated) => this.replaceInState(updated),
        error: () => this._tasks.set(snapshot),
      }),
    );
  }

  private replaceInState(task: Task): void {
    this._tasks.update((tasks) => tasks.map((t) => (t.id === task.id ? task : t)));
  }
}
