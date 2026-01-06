# Todo App Backend

This is the backend for a simple Todo application. It provides a RESTful API for managing todos.

## Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/react-todo.git
    ```
2.  Navigate to the backend directory:
    ```bash
    cd react-todo/backend
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

## Usage

To start the server, run the following command:

```bash
npm run dev
```

The server will start on port 3000.

## API Endpoints

### Get all todos

-   **URL:** `/todos`
-   **Method:** `GET`
-   **Success Response:**
    -   **Code:** 200
    -   **Content:**
        ```json
        {
            "todos": [
                {
                    "_id": "60f1b3b3b3b3b3b3b3b3b3b3",
                    "title": "My first todo",
                    "description": "This is my first todo",
                    "completed": false
                }
            ]
        }
        ```

### Create a todo

-   **URL:** `/todo`
-   **Method:** `POST`
-   **Data Params:**
    ```json
    {
        "title": "My first todo",
        "description": "This is my first todo"
    }
    ```
-   **Success Response:**
    -   **Code:** 200
    -   **Content:**
        ```json
        {
            "message": "todo created, u happy now?"
        }
        ```

### Mark a todo as completed

-   **URL:** `/completed`
-   **Method:** `PUT`
-   **Data Params:**
    ```json
    {
        "id": "60f1b3b3b3b3b3b3b3b3b3b3"
    }
    ```
-   **Success Response:**
    -   **Code:** 200
    -   **Content:**
        ```json
        {
            "message": "todo marked as completed!"
        }
        ```

### Delete a todo

-   **URL:** `/delete`
-   **Method:** `DELETE`
-   **Data Params:**
    ```json
    {
        "id": "60f1b3b3b3b3b3b3b3b3b3b3"
    }
    ```
-   **Success Response:**
    -   **Code:** 200
    -   **Content:**
        ```json
        {
            "message": "todo deleted!"
        }
        ```

## Dependencies

-   [cors](https://www.npmjs.com/package/cors): For enabling CORS.
-   [express](https://www.npmjs.com/package/express): A minimal and flexible Node.js web application framework.
-   [mongoose](https://www.npmjs.com/package/mongoose): A MongoDB object modeling tool designed to work in an asynchronous environment.
-   [zod](https://www.npmjs.com/package/zod): A TypeScript-first schema declaration and validation library.
