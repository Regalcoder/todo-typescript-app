import { Request, Response } from 'express';
import { TodoService } from '../services/todoService';
import { TodoInput } from '../types';

export class TodoController {
    private todoService: TodoService;

    constructor() {
        this.todoService = new TodoService();
    }

    public createTodo = async (req: Request, res: Response): Promise<void> => {
        const todoInput: TodoInput = req.body;
        if (!todoInput || !todoInput.title || todoInput.title.trim() === '') {
            res.status(400).json({ error: 'Title is required' });
            return;
        }
        const newTodo = await this.todoService.addTodo(todoInput);
        res.status(201).json(newTodo);
    };

    public getTodos = async (req: Request, res: Response): Promise<void> => {
        const todos = await this.todoService.fetchTodos();
        res.status(200).json(todos);
    };

    public updateTodo = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;
        const todoInput: TodoInput = req.body;
        const updatedTodo = await this.todoService.modifyTodo(id, todoInput);
        if (!updatedTodo) {
            res.status(404).json({ error: 'Todo not found' });
            return;
        }
        res.status(200).json(updatedTodo);
    };

    public deleteTodo = async (req: Request, res: Response): Promise<void> => {
        const { id } = req.params;
        const deleted = await this.todoService.removeTodo(id);
        if (!deleted) {
            res.status(404).json({ error: 'Todo not found' });
            return;
        }
        res.status(204).send();
    };
}