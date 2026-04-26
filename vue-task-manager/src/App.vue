<script setup>
import { onMounted, computed } from 'vue'
import { useTaskStore } from './stores/taskStore'
import TaskInput from './components/TaskInput.vue'
import TaskItem from './components/TaskItem.vue'
import TaskFilters from './components/TaskFilters.vue'
import TaskStats from './components/TaskStats.vue'

const taskStore = useTaskStore()

// Загрузка данных при монтировании
onMounted(() => {
  taskStore.loadFromStorage()
  taskStore.applyDarkMode()
})

const filteredTasks = computed(() => taskStore.filteredTasks)
const stats = computed(() => taskStore.stats)
const isLoading = computed(() => taskStore.isLoading)
</script>

<template>
  <div class="app-container" :class="{ 'dark-mode': taskStore.darkMode }">
    <header class="app-header">
      <div class="header-top">
        <h1>📋 Менеджер Задач</h1>
        <button 
          @click="taskStore.toggleDarkMode()" 
          class="theme-toggle"
          :title="taskStore.darkMode ? 'Светлая тема' : 'Тёмная тема'"
        >
          {{ taskStore.darkMode ? '☀️' : '🌙' }}
        </button>
      </div>
      <p class="subtitle">Организуйте свои дела эффективно</p>
    </header>

    <main class="main-content">
      <TaskStats 
        :total="stats.total" 
        :active="stats.active" 
        :completed="stats.completed"
        :by-priority="stats.byPriority"
      />
      
      <TaskInput @add-task="taskStore.addTask" />
      
      <TaskFilters 
        :current-filter="taskStore.filter" 
        @filter-change="taskStore.setFilter" 
      />
      
      <div v-if="isLoading" class="loading-state">
        <div class="spinner"></div>
        <p>Синхронизация...</p>
      </div>
      
      <div v-else-if="filteredTasks.length === 0" class="empty-state">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
        <p>{{ taskStore.filter === 'all' ? 'Нет задач. Добавьте первую!' : 'Нет задач в этой категории' }}</p>
      </div>
      
      <ul v-else class="task-list">
        <TaskItem
          v-for="(task, index) in filteredTasks"
          :key="task.id"
          :task="task"
          :index="index"
          @toggle-task="taskStore.toggleTask"
          @delete-task="taskStore.deleteTask"
          @update-task="taskStore.updateTask"
          @move-task="taskStore.moveTask"
        />
      </ul>
      
      <button 
        v-if="taskStore.tasks.length > 0"
        @click="taskStore.syncWithBackend" 
        class="sync-btn"
        :disabled="isLoading"
      >
        {{ isLoading ? 'Синхронизация...' : '🔄 Синхронизировать' }}
      </button>
    </main>

    <footer class="app-footer">
      <p>Создано с использованием Vue 3 + Pinia + Vite</p>
    </footer>
  </div>
</template>

<style scoped>
.header-top {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
}

.theme-toggle {
  padding: 8px 12px;
  font-size: 20px;
  background: white;
  border: 2px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.theme-toggle:hover {
  border-color: var(--primary);
  transform: scale(1.1);
}

.loading-state {
  text-align: center;
  padding: 40px;
  color: var(--text-secondary);
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.sync-btn {
  width: 100%;
  margin-top: 20px;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background-color: var(--primary);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.sync-btn:hover:not(:disabled) {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
}

.sync-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.dark-mode .task-item {
  background-color: #2d3748;
}

.dark-mode .task-text {
  color: #e2e8f0;
}
</style>
