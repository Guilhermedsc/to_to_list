<template>
    <ul>
        <li>
            <input type="checkbox" :checked="todo.completed" @change="$emit('toggle')" />
            <span v-if="!isEditing" :class="{ completed: todo.completed }">
                {{ todo.text }}
            </span>
            <input v-if="isEditing" v-model="newText" @keyup.enter="saveEdit" @blur="saveEdit" />
            <button @click="toggleEdit">{{ isEditing ? "Salvar" : "Editar" }}</button>
            <button @click="$emit('delete')">Excluir</button>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { ref } from "vue"
import type { Todo } from "../types/Todo"

const props = defineProps<{
    todo: Todo
}>()

const emit = defineEmits(["toggle", "delete", "edit"])

const isEditing = ref(false)
const newText = ref(props.todo.text)

function toggleEdit() {
    if (isEditing.value) {
        saveEdit()
    }
    isEditing.value = !isEditing.value
}

function saveEdit() {
    if (newText.value.trim()) {
        emit("edit", { id: props.todo.id, newText: newText.value })
    }
    isEditing.value = false
}
</script>
