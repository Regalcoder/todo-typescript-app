import { Todo, TodoInput } from '../types';

export class TodoRepository {
    private store: Map<string, Todo> = new Map();

    create(input: TodoInput): Todo {
        const id = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
        const todo: Todo = {
            id,
            title: input.title,
            completed: !!input.completed,
            createdAt: new Date().toISOString(),
        };
        this.store.set(id, todo);
        return todo;
    }

    findAll(): Todo[] {
        return Array.from(this.store.values()).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    }

    update(id: string, input: TodoInput): Todo | null {
        const existing = this.store.get(id);
        if (!existing) return null;
        const updated: Todo = {
            ...existing,
            title: input.title ?? existing.title,
            completed: input.completed ?? existing.completed,
        };
        this.store.set(id, updated);
        return updated;
    }

    delete(id: string): boolean {
        return this.store.delete(id);
    }
}