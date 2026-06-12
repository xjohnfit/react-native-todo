export type Priority = 'low' | 'medium' | 'high';

export type Filter = 'all' | 'active' | 'completed';

export interface Todo {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    priority: Priority;
    dueDate?: string; // "YYYY-MM-DD"
    createdAt: string;
}

export interface TodoFormValues {
    title: string;
    description: string;
    priority: Priority;
    dueDate: string;
}
