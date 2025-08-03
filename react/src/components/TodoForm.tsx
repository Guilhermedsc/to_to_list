import React, { useState } from "react"

interface Props {
    addTodo: (text: string) => void
}

const TodoForm: React.FC<Props> = ({ addTodo }) => {
    const [text, setText] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!text.trim()) return
        addTodo(text)
        setText("")
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Digite uma nova tarefa" />
            <button type="submit">Adicionar</button>
        </form>
    )
}

export default TodoForm
