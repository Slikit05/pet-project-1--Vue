<template>
  <form @submit.prevent="addTask" class="task-input-form">
    <div class="input-row">
      <input
        v-model="newTaskText"
        type="text"
        placeholder="Что нужно сделать?"
        class="task-input"
        :class="{ 'error': error }"
      />
    </div>
    
    <div class="options-row">
      <div class="option-group">
        <label>Приоритет:</label>
        <select v-model="selectedPriority" class="option-select">
          <option value="low">🟢 Низкий</option>
          <option value="medium">🟡 Средний</option>
          <option value="high">🔴 Высокий</option>
        </select>
      </div>
      
      <div class="option-group">
        <label>Категория:</label>
        <select v-model="selectedCategory" class="option-select">
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.icon }} {{ cat.name }}
          </option>
        </select>
      </div>
      
      <div class="option-group tags-group">
        <label>Теги:</label>
        <div class="tags-input-container">
          <input
            v-model="tagInput"
            @keydown.enter.prevent="addTag"
            type="text"
            placeholder="Тег + Enter"
            class="tags-input"
          />
          <div class="tags-list">
            <span v-for="(tag, idx) in selectedTags" :key="idx" class="tag-badge">
              {{ tag }}
              <button type="button" @click="removeTag(idx)" class="tag-remove">×</button>
            </span>
          </div>
        </div>
      </div>
    </div>
    
    <button type="submit" class="add-btn" :disabled="!newTaskText.trim()">
      Добавить
    </button>
  </form>
  <p v-if="error" class="error-message">{{ error }}</p>
</template>

<script setup>
import { ref, watch } from 'vue'
import { categories } from '../composables/useTaskOptions'

const emit = defineEmits(['add-task'])

const newTaskText = ref('')
const selectedPriority = ref('medium')
const selectedCategory = ref('general')
const selectedTags = ref([])
const tagInput = ref('')
const error = ref('')

watch(newTaskText, () => {
  if (error.value) {
    error.value = ''
  }
})

const addTag = () => {
  const tag = tagInput.value.trim().toLowerCase()
  if (tag && !selectedTags.value.includes(tag)) {
    selectedTags.value.push(tag)
    tagInput.value = ''
  }
}

const removeTag = (index) => {
  selectedTags.value.splice(index, 1)
}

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
  
  emit('add-task', {
    text: trimmedText,
    priority: selectedPriority.value,
    category: selectedCategory.value,
    tags: [...selectedTags.value]
  })
  
  newTaskText.value = ''
  selectedPriority.value = 'medium'
  selectedCategory.value = 'general'
  selectedTags.value = []
  tagInput.value = ''
}
</script>

<style scoped>
.task-input-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.input-row {
  width: 100%;
}

.options-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
}

.option-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.option-group label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}

.option-select {
  padding: 8px 12px;
  font-size: 14px;
  border: 2px solid var(--border);
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.option-select:focus {
  border-color: var(--primary);
  outline: none;
}

.tags-group {
  flex: 1;
  min-width: 200px;
}

.tags-input-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tags-input {
  padding: 8px 12px;
  font-size: 14px;
  border: 2px solid var(--border);
  border-radius: 8px;
  outline: none;
  transition: all 0.3s ease;
}

.tags-input:focus {
  border-color: var(--primary);
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  font-size: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 16px;
}

.tag-remove {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  padding: 0;
  opacity: 0.8;
}

.tag-remove:hover {
  opacity: 1;
}

.task-input {
  width: 100%;
  padding: 14px 18px;
  font-size: 16px;
  border: 2px solid var(--border);
  border-radius: 10px;
  outline: none;
  transition: all 0.3s ease;
}

.task-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.task-input.error {
  border-color: var(--danger);
}

.add-btn {
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background-color: var(--primary);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-end;
}

.add-btn:hover:not(:disabled) {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
}

.add-btn:disabled {
  background-color: #a5a6f6;
  cursor: not-allowed;
}

.error-message {
  color: var(--danger);
  font-size: 14px;
  margin-top: -10px;
  padding-left: 5px;
}
</style>
