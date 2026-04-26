<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import TaskInput from './components/TaskInput.vue'
import TaskItem from './components/TaskItem.vue'
import TaskFilters from './components/TaskFilters.vue'
import TaskStats from './components/TaskStats.vue'

const tasks = ref([])
const filter = ref('all')

// Загрузка задач из localStorage при монтировании
onMounted(() => {
  const savedTasks = localStorage.getItem('tasks')
  if (savedTasks) {
    tasks.value = JSON.parse(savedTasks)
  }
})

// Сохранение задач в localStorage при изменении
watch(tasks, () => {
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}, { deep: true })

const addTask = (text) => {
  const newTask = {
    id: Date.now(),
    text,
    completed: false,
    createdAt: new Date().toISOString()
  }
  tasks.value.unshift(newTask)
}

const toggleTask = (id) => {
  const task = tasks.value.find(t => t.id === id)
  if (task) {
    task.completed = !task.completed
  }
}

const deleteTask = (id) => {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

const filteredTasks = computed(() => {
  switch (filter.value) {
    case 'active':
      return tasks.value.filter(task => !task.completed)
    case 'completed':
      return tasks.value.filter(task => task.completed)
    default:
      return tasks.value
  }
})

const stats = computed(() => {
  const total = tasks.value.length
  const completed = tasks.value.filter(t => t.completed).length
  const active = total - completed
  return { total, active, completed }
})

const changeFilter = (newFilter) => {
  filter.value = newFilter
}
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1>📋 Менеджер Задач</h1>
      <p class="subtitle">Организуйте свои дела эффективно</p>
    </header>

    <main class="main-content">
      <TaskStats 
        :total="stats.total" 
        :active="stats.active" 
        :completed="stats.completed" 
      />
      
      <TaskInput @add-task="addTask" />
      
      <TaskFilters :current-filter="filter" @filter-change="changeFilter" />
      
      <div v-if="filteredTasks.length === 0" class="empty-state">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
        <p>{{ filter === 'all' ? 'Нет задач. Добавьте первую!' : 'Нет задач в этой категории' }}</p>
      </div>
      
      <ul v-else class="task-list">
        <TaskItem
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle-task="toggleTask"
          @delete-task="deleteTask"
        />
      </ul>
    </main>

    <footer class="app-footer">
      <p>Создано с использованием Vue 3 + Vite</p>
    </footer>
  </div>
</template>
