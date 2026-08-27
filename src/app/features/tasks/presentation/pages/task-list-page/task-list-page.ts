import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { TasksStore, TaskFilter } from '../../../application/state/tasks.store';
import { Task } from '../../../domain/models/task.model';
import { TaskItem } from '../../components/task-item/task-item';
import { TaskFormDialog } from '../../components/task-form-dialog/task-form-dialog';
import { ConfirmDialog } from '../../../../../shared/ui/confirm-dialog/confirm-dialog';
import { NotificationService } from '../../../../../shared/ui/snackbar/notification.service';

@Component({
  selector: 'app-task-list-page',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatButtonToggleModule,
    MatProgressBarModule,
    TaskItem,
  ],
  templateUrl: './task-list-page.html',
  styleUrl: './task-list-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListPage implements OnInit {
  protected readonly tasksStore = inject(TasksStore);
  private readonly dialog = inject(MatDialog);
  private readonly notifications = inject(NotificationService);

  ngOnInit(): void {
    this.tasksStore.loadAll();
  }

  setFilter(filter: TaskFilter): void {
    this.tasksStore.setFilter(filter);
  }

  openCreateDialog(): void {
    this.dialog.open(TaskFormDialog, { width: '420px', data: {} });
  }

  openEditDialog(task: Task): void {
    this.dialog.open(TaskFormDialog, { width: '420px', data: { task } });
  }

  toggle(task: Task): void {
    this.tasksStore.toggleComplete(task).subscribe({
      error: () => this.notifications.error('No se pudo actualizar la tarea.'),
    });
  }

  confirmDelete(task: Task): void {
    const ref = this.dialog.open(ConfirmDialog, {
      width: '360px',
      data: {
        title: 'Eliminar tarea',
        message: `¿Seguro que quieres eliminar "${task.title}"? Esta acción no se puede deshacer.`,
        confirmLabel: 'Eliminar',
        danger: true,
      },
    });

    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed) return;
      this.tasksStore.remove(task.id).subscribe({
        next: () => this.notifications.success('Tarea eliminada.'),
        error: () => this.notifications.error('No se pudo eliminar la tarea.'),
      });
    });
  }
}
