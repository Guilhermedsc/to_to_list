<template>
    <form @submit.prevent="submit">
        <input v-model="text" placeholder="Digite uma nova tarefa" />
        <button type="submit">Adicionar</button>
    </form>
</template>

<script setup lang="ts">
import { ref } from "vue"
const text = ref("")
const emit = defineEmits(["add"])

function submit() {
    if (!text.value.trim()) return
    emit("add", text.value)
    text.value = ""
}
</script>
