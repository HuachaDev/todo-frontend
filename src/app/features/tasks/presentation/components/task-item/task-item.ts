import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

import { Task } from '../../../domain/models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [MatCheckboxModule, MatIconModule, MatButtonModule, MatTooltipModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskItem {
  readonly task = input.required<Task>();

  readonly toggle = output<Task>();
  readonly edit = output<Task>();
  readonly delete = output<Task>();
}
