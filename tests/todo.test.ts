import request from 'supertest';
import app from '../src/app';
import { TodoService } from '../src/services/todoService';
import { Todo } from '../src/models/todo';

jest.mock('../src/services/todoService');

describe('Todo API', () => {
    const todoService = new TodoService();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should create a new todo', async () => {
        const newTodo = { id: 1, title: 'Test Todo', description: 'Test Description', completed: false };
        (todoService.addTodo as jest.Mock).mockResolvedValue(newTodo);

        const response = await request(app).post('/todos').send(newTodo);

        expect(response.status).toBe(201);
        expect(response.body).toEqual(newTodo);
        expect(todoService.addTodo).toHaveBeenCalledWith(newTodo);
    });

    it('should fetch all todos', async () => {
        const todos = [
            { id: 1, title: 'Test Todo 1', description: 'Test Description 1', completed: false },
            { id: 2, title: 'Test Todo 2', description: 'Test Description 2', completed: true },
        ];
        (todoService.fetchTodos as jest.Mock).mockResolvedValue(todos);

        const response = await request(app).get('/todos');

        expect(response.status).toBe(200);
        expect(response.body).toEqual(todos);
        expect(todoService.fetchTodos).toHaveBeenCalled();
    });

    it('should update a todo', async () => {
        const updatedTodo = { id: 1, title: 'Updated Todo', description: 'Updated Description', completed: true };
        (todoService.modifyTodo as jest.Mock).mockResolvedValue(updatedTodo);

        const response = await request(app).put('/todos/1').send(updatedTodo);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(updatedTodo);
        expect(todoService.modifyTodo).toHaveBeenCalledWith(1, updatedTodo);
    });

    it('should delete a todo', async () => {
        (todoService.removeTodo as jest.Mock).mockResolvedValue(true);

        const response = await request(app).delete('/todos/1');

        expect(response.status).toBe(204);
        expect(todoService.removeTodo).toHaveBeenCalledWith(1);
    });
});