import { TodoRepository } from '../repositories/todoRepository';
import { Todo, TodoInput } from '../types';

export class TodoService {
    private repo: TodoRepository;

    constructor() {
        this.repo = new TodoRepository();
    }

    async addTodo(input: TodoInput): Promise<Todo> {
        return this.repo.create(input);
    }

    async fetchTodos(): Promise<Todo[]> {
        return this.repo.findAll();
    }

    async modifyTodo(id: string, input: TodoInput): Promise<Todo | null> {
        return this.repo.update(id, input);
    }

    async removeTodo(id: string): Promise<boolean> {
        return this.repo.delete(id);
    }
}