import { Router } from 'express';
import { TodoController } from '../controllers/todoController';

const router = Router();
const controller = new TodoController();

router.post('/todos', controller.createTodo);
router.get('/todos', controller.getTodos);
router.put('/todos/:id', controller.updateTodo);
router.delete('/todos/:id', controller.deleteTodo);

export default router;