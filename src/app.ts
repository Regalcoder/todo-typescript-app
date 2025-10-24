import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import todoRoutes from './routes/todoRoutes';

const app = express();

app.use(express.json());

// Add CORS headers
app.use((_req: Request, res: Response, next: NextFunction) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api', todoRoutes);

// Add a root route and a small API index
app.get('/', (_req: Request, res: Response) => {
    // simple redirect to the API root
    res.redirect('/api');
});

app.get('/api', (_req: Request, res: Response) => {
    res.json({
        message: 'To-do API',
        endpoints: {
            list: 'GET /api/todos',
            create: 'POST /api/todos',
            update: 'PUT /api/todos/:id',
            delete: 'DELETE /api/todos/:id'
        }
    });
});

// basic error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(err?.status || 500).json({ error: err?.message || 'Internal Server Error' });
});

export default app;