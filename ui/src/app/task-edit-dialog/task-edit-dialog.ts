import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Angular Material
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { TodoTask, TaskStatus, TaskPriority } from '../task';

export interface TaskEditData {
  task: TodoTask;
}

@Component({
  selector: 'app-task-edit-dialog',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
  ],
  templateUrl: './task-edit-dialog.html',
  styleUrl: './task-edit-dialog.css',
})
export class TaskEditDialog {
  form: FormGroup;

  statusOptions: { value: TaskStatus; label: string }[] = [
    { value: 'todo',        label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'done',        label: 'Done' },
  ];

  priorityOptions: { value: TaskPriority; label: string }[] = [
    { value: 'high',   label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low',    label: 'Low' },
  ];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<TaskEditDialog>,
    @Inject(MAT_DIALOG_DATA) public data: TaskEditData,
  ) {
    this.form = this.fb.group({
      title:       [data.task.title,       [Validators.required, Validators.minLength(3)]],
      description: [data.task.description, [Validators.required]],
      status:      [data.task.status,      [Validators.required]],
      priority:    [data.task.priority,    [Validators.required]],
      dueDate:     [data.task.dueDate,     [Validators.required]],
      assignee:    [data.task.assignee,    [Validators.required]],
    });
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef.close({ ...this.data.task, ...this.form.value } as TodoTask);
  }

  cancel() {
    this.dialogRef.close(null);
  }
}
