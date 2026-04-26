<template>
  <form @submit.prevent="addTask" class="task-input-form">
    <input
      v-model="newTaskText"
      type="text"
      placeholder="Что нужно сделать?"
      class="task-input"
      :class="{ 'error': error }"
    />
    <button type="submit" class="add-btn" :disabled="!newTaskText.trim()">
      Добавить
    </button>
  </form>
  <p v-if="error" class="error-message">{{ error }}</p>
</template>

<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['add-task'])

const newTaskText = ref('')
const error = ref('')

watch(newTaskText, () => {
  if (error.value) {
    error.value = ''
  }
})

const addTask = () => {
  const trimmedText = newTaskText.value.trim()
  
  if (!trimmedText) {
    error.value = 'Введите название задачи'
    return
  }
  
  if (trimmedText.length > 100) {
    error.value = 'Название задачи не должно превышать 100 символов'
    return
  }
  
  emit('add-task', trimmedText)
  newTaskText.value = ''
}
</script>

<style scoped>
.task-input-form {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.task-input {
  flex: 1;
  padding: 14px 18px;
  font-size: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  outline: none;
  transition: all 0.3s ease;
}

.task-input:focus {
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.task-input.error {
  border-color: #ef4444;
}

.add-btn {
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background-color: #4f46e5;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-btn:hover:not(:disabled) {
  background-color: #4338ca;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
}

.add-btn:disabled {
  background-color: #a5a6f6;
  cursor: not-allowed;
}

.error-message {
  color: #ef4444;
  font-size: 14px;
  margin-top: -15px;
  margin-bottom: 15px;
  padding-left: 5px;
}
</style>
