import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../../../../environments/environment';
import { TaskRepositoryPort } from '../../domain/ports/task-repository.port';
import { CreateTaskPayload, Task, UpdateTaskPayload } from '../../domain/models/task.model';
import { TaskCollectionResponse, TaskDto, TaskResourceResponse } from './task.dto';


@Injectable()
export class TaskHttpRepository extends TaskRepositoryPort {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/tasks`;

  list(): Observable<Task[]> {
    return this.http
      .get<TaskCollectionResponse | TaskDto[]>(this.baseUrl)
      .pipe(map((res) => (Array.isArray(res) ? res : res.data).map(toTask)));
  }

  create(payload: CreateTaskPayload): Observable<Task> {
    return this.http
      .post<TaskResourceResponse | TaskDto>(this.baseUrl, payload)
      .pipe(map((res) => toTask('data' in res ? res.data : res)));
  }

  update(id: number, payload: UpdateTaskPayload): Observable<Task> {
    return this.http
      .put<TaskResourceResponse | TaskDto>(`${this.baseUrl}/${id}`, payload)
      .pipe(map((res) => toTask('data' in res ? res.data : res)));
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}

function toTask(dto: TaskDto): Task {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    completed: dto.completed,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
  };
}
