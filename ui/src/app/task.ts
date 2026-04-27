import { Injectable, signal } from '@angular/core';

export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface TodoTask {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignee: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private _tasks = signal<TodoTask[]>([
    { id: 1, title: 'Design landing page mockup', description: 'Create wireframes and high-fidelity mockups for the new landing page.', status: 'done', priority: 'high', dueDate: '2026-04-20', assignee: 'Kevin D.' },
    { id: 2, title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated builds, tests, and deployments.', status: 'in-progress', priority: 'high', dueDate: '2026-04-28', assignee: 'Kevin D.' },
    { id: 3, title: 'Write unit tests for auth module', description: 'Achieve 80%+ coverage on the authentication service and guards.', status: 'in-progress', priority: 'medium', dueDate: '2026-04-30', assignee: 'Kevin D.' },
    { id: 4, title: 'Update API documentation', description: 'Document all REST endpoints using OpenAPI / Swagger spec.', status: 'todo', priority: 'medium', dueDate: '2026-05-05', assignee: 'Kevin D.' },
    { id: 5, title: 'Database schema migration', description: 'Apply pending Flyway migrations to the staging database.', status: 'todo', priority: 'high', dueDate: '2026-05-02', assignee: 'Kevin D.' },
    { id: 6, title: 'Performance audit', description: 'Run Lighthouse and identify improvements for page speed and accessibility.', status: 'todo', priority: 'low', dueDate: '2026-05-10', assignee: 'Kevin D.' },
    { id: 7, title: 'Code review: payment service', description: 'Review PR #142 – Stripe integration for subscription billing.', status: 'done', priority: 'high', dueDate: '2026-04-18', assignee: 'Kevin D.' },
    { id: 8, title: 'Setup error monitoring', description: 'Integrate Sentry for real-time error tracking in production.', status: 'todo', priority: 'medium', dueDate: '2026-05-08', assignee: 'Kevin D.' },
    { id: 9, title: 'Refactor shared components', description: 'Extract reusable UI primitives into a shared component library.', status: 'in-progress', priority: 'low', dueDate: '2026-05-15', assignee: 'Kevin D.' },
  ]);

  readonly tasks = this._tasks.asReadonly();

  updateStatus(id: number, status: TaskStatus) {
    this._tasks.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, status } : t)
    );
  }

  updateTask(updated: TodoTask) {
    this._tasks.update(tasks =>
      tasks.map(t => t.id === updated.id ? { ...updated } : t)
    );
  }
}
