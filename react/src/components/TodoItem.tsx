import React, { useState } from "react"
import { Todo } from "../types"

interface Props {
    todo: Todo
    toggleTodo: (id: number) => void
    deleteTodo: (id: number) => void
    editTodo: (id: number, newText: string) => void
}

const TodoItem: React.FC<Props> = ({ todo, toggleTodo, deleteTodo, editTodo }) => {
    const [isEditing, setIsEditing] = useState(false)
    const [newText, setNewText] = useState(todo.text)

    const handleEdit = () => {
        if (isEditing && newText.trim()) {
            editTodo(todo.id, newText)
        }
        setIsEditing(!isEditing)
    }

    return (
        <li>
            <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
            {isEditing ? <input type="text" value={newText} onChange={(e) => setNewText(e.target.value)} /> : <span className={todo.completed ? "completed" : ""}>{todo.text}</span>}
            <button onClick={handleEdit}>{isEditing ? "Salvar" : "Editar"}</button>
            <button onClick={() => deleteTodo(todo.id)}>Excluir</button>
        </li>
    )
}

export default TodoItem
