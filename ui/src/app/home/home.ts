import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Angular Material
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { TaskService, TodoTask, TaskStatus, TaskPriority } from '../task';
import { TaskEditDialog } from '../task-edit-dialog/task-edit-dialog';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatBadgeModule,
    MatProgressBarModule,
    MatCardModule,
    MatDividerModule,
    MatSnackBarModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private taskService = inject(TaskService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  filterStatus = signal<TaskStatus | 'all'>('all');
  searchQuery = signal('');

  displayedColumns = ['priority', 'title', 'status', 'dueDate', 'assignee', 'actions'];

  tasks = this.taskService.tasks;

  filteredTasks = computed(() => {
    const q = this.searchQuery().toLowerCase();
    const s = this.filterStatus();
    return this.tasks().filter(t => {
      const matchesSearch = !q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      const matchesStatus = s === 'all' || t.status === s;
      return matchesSearch && matchesStatus;
    });
  });

  stats = computed(() => {
    const all = this.tasks();
    return {
      total: all.length,
      done: all.filter(t => t.status === 'done').length,
      inProgress: all.filter(t => t.status === 'in-progress').length,
      todo: all.filter(t => t.status === 'todo').length,
      donePercent: Math.round((all.filter(t => t.status === 'done').length / all.length) * 100),
    };
  });

  statusOptions: { value: TaskStatus | 'all'; label: string }[] = [
    { value: 'all',         label: 'All Tasks' },
    { value: 'todo',        label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'done',        label: 'Done' },
  ];

  onSearchChange(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  onFilterChange(value: TaskStatus | 'all') {
    this.filterStatus.set(value);
  }

  changeStatus(task: TodoTask, status: TaskStatus) {
    this.taskService.updateStatus(task.id, status);
  }

  openEditDialog(task: TodoTask) {
    const ref = this.dialog.open(TaskEditDialog, {
      data: { task },
      panelClass: 'dark-dialog',
      disableClose: false,
      autoFocus: 'first-tabbable',
    });

    ref.afterClosed().subscribe((result: TodoTask | null) => {
      if (result) {
        this.taskService.updateTask(result);
        this.snackBar.open('Task updated successfully!', 'Dismiss', {
          duration: 3000,
          panelClass: 'success-snackbar',
          horizontalPosition: 'right',
          verticalPosition: 'bottom',
        });
      }
    });
  }

  priorityIcon(p: TaskPriority) {
    return p === 'high'   ? 'keyboard_double_arrow_up'
         : p === 'medium' ? 'drag_handle'
         :                  'keyboard_double_arrow_down';
  }

  isOverdue(dueDate: string, status: TaskStatus) {
    return status !== 'done' && new Date(dueDate) < new Date();
  }
}
