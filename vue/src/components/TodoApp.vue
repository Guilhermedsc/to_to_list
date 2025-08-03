<template>
    <div class="container">
        <h1>To-Do List</h1>
        <TodoForm @add="addTodo" />
        <TodoList :todos="todos" @toggle="toggleTodo" @delete="deleteTodo" @edit="editTodo" />
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import type { Todo } from "../types/Todo"
import TodoForm from "./TodoForm.vue"
import TodoList from "./TodoList.vue"

const todos = ref<Todo[]>([])

function addTodo(text: string) {
    todos.value.push({
        id: Date.now(),
        text,
        completed: false,
    })
}

function toggleTodo(id: number) {
    const todo = todos.value.find((t) => t.id === id)
    if (todo) todo.completed = !todo.completed
}

function deleteTodo(id: number) {
    todos.value = todos.value.filter((t) => t.id !== id)
}

function editTodo(id: number, newText: string) {
    const todo = todos.value.find((t) => t.id === id)
    if (todo && newText.trim()) todo.text = newText
}
</script>
