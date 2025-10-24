# To-Do TypeScript Application

This is a simple To-Do application built with TypeScript and Express. It allows users to create, read, update, and delete todo items.

## Features

- Create new todo items
- Retrieve all todo items
- Update existing todo items
- Delete todo items

## Technologies Used

- TypeScript
- Express
- Jest for testing
- ESLint for code linting

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/todo-typescript-app.git
   ```

2. Navigate to the project directory:

   ```
   cd todo-typescript-app
   ```

3. Install the dependencies:

   ```
   npm install
   ```

### Running the Application

To start the application, run:

```
npm start
```

The server will start on `http://localhost:3000`.

### Running Tests

To run the tests, use the following command:

```
npm test
```

### Linting

To lint the code, run:

```
npm run lint
```

## API Endpoints

- `POST /todos` - Create a new todo
- `GET /todos` - Retrieve all todos
- `PUT /todos/:id` - Update a todo by ID
- `DELETE /todos/:id` - Delete a todo by ID

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.