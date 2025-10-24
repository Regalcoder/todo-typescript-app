export function validateTodo(todo: any): boolean {
    if (!todo.title || typeof todo.title !== 'string') {
        return false;
    }
    if (todo.description && typeof todo.description !== 'string') {
        return false;
    }
    if (typeof todo.completed !== 'boolean') {
        return false;
    }
    return true;
}

export function validateTodoId(id: any): boolean {
    return typeof id === 'string' && id.trim() !== '';
}