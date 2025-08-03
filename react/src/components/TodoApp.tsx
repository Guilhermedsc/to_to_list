import React, { useEffect, useState } from "react";
import { Todo } from "../types";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

const TodoApp: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>([]);

    const addTodo = (text: string) => {
        const newTodo: Todo = {
            id: Date.now(),
            text,
            completed: false,
        };
        setTodos([...todos, newTodo]);
    };

    const toggleTodo = (id: number) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const deleteTodo = (id: number) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const editTodo = (id: number, newText: string) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, text: newText } : todo
            )
        );
    };

    useEffect(() => {
        performance.mark("end");

        performance.measure("app-initialization", "init", "end");

        const measure = performance.getEntriesByName("app-initialization")[0];
        console.log(performance.getEntriesByName("mark"));

        console.log(performance.getEntriesByName("measure"));
        if (measure) {
            console.table(measure);
        }
    }, []);
    return (
        <div className="container">
            <h1>To-Do List</h1>
            <TodoForm addTodo={addTodo} />
            <TodoList
                todos={todos}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
            />
        </div>
    );
};

export default TodoApp;
