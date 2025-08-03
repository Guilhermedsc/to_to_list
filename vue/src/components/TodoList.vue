<template>
    <ul>
        <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" @toggle="$emit('toggle', todo.id)" @delete="$emit('delete', todo.id)" @edit="$emit('edit', $event)" />
    </ul>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from "vue"
import TodoItem from "./TodoItem.vue"
import type { Todo } from "../types/Todo"

defineProps<{
    todos: Todo[]
}>()

defineEmits(["toggle", "delete", "edit"])
</script>
