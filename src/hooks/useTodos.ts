import { seedTodos } from '@/data/seeds';
import type { Filter, Todo, TodoFormValues } from '@/types/todo';
import { useMemo, useState } from 'react';

let nextId = seedTodos.length + 1;

export function useTodos() {
    const [todos, setTodos] = useState<Todo[]>(seedTodos);
    const [filter, setFilter] = useState<Filter>('all');

    const filteredTodos = useMemo(() => {
        switch (filter) {
            case 'active':
                return todos.filter((t) => !t.completed);
            case 'completed':
                return todos.filter((t) => t.completed);
            default:
                return todos;
        }
    }, [todos, filter]);

    const counts = useMemo(
        () => ({
            all: todos.length,
            active: todos.filter((t) => !t.completed).length,
            completed: todos.filter((t) => t.completed).length,
        }),
        [todos],
    );

    function addTodo(values: TodoFormValues) {
        const todo: Todo = {
            id: String(nextId++),
            title: values.title.trim(),
            description: values.description.trim() || undefined,
            completed: false,
            priority: values.priority,
            dueDate: values.dueDate.trim() || undefined,
            createdAt: new Date().toISOString(),
        };
        setTodos((prev) => [todo, ...prev]);
    }

    function updateTodo(id: string, values: TodoFormValues) {
        setTodos((prev) =>
            prev.map((t) =>
                t.id === id
                    ? {
                          ...t,
                          title: values.title.trim(),
                          description: values.description.trim() || undefined,
                          priority: values.priority,
                          dueDate: values.dueDate.trim() || undefined,
                      }
                    : t,
            ),
        );
    }

    function deleteTodo(id: string) {
        setTodos((prev) => prev.filter((t) => t.id !== id));
    }

    function toggleTodo(id: string) {
        setTodos((prev) =>
            prev.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t,
            ),
        );
    }

    return {
        todos: filteredTodos,
        filter,
        setFilter,
        counts,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleTodo,
    };
}
