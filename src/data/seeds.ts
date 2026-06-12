import type { Todo } from '@/types/todo';

export const seedTodos: Todo[] = [
    {
        id: '1',
        title: 'Buy groceries',
        description: 'Milk, eggs, bread, coffee, and fresh vegetables',
        completed: false,
        priority: 'medium',
        dueDate: '2026-06-12',
        createdAt: '2026-06-10T09:00:00Z',
    },
    {
        id: '2',
        title: 'Finish project proposal',
        description:
            'Write the executive summary and attach budget spreadsheet',
        completed: false,
        priority: 'high',
        dueDate: '2026-06-13',
        createdAt: '2026-06-10T10:00:00Z',
    },
    {
        id: '3',
        title: 'Morning run',
        description: '5km around the park',
        completed: true,
        priority: 'low',
        dueDate: '2026-06-11',
        createdAt: '2026-06-10T06:00:00Z',
    },
    {
        id: '4',
        title: 'Read clean code chapter',
        description: 'Chapter 4 – Comments',
        completed: false,
        priority: 'low',
        dueDate: '2026-06-15',
        createdAt: '2026-06-10T11:00:00Z',
    },
    {
        id: '5',
        title: 'Schedule dentist appointment',
        description: undefined,
        completed: false,
        priority: 'medium',
        dueDate: undefined,
        createdAt: '2026-06-10T12:00:00Z',
    },
    {
        id: '6',
        title: 'Deploy staging build',
        description: 'Run smoke tests after deploy',
        completed: true,
        priority: 'high',
        dueDate: '2026-06-11',
        createdAt: '2026-06-10T08:00:00Z',
    },
];
