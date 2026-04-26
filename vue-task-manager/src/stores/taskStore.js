import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref([])
  const filter = ref('all')
  const darkMode = ref(false)
  const isLoading = ref(false)
  const error = ref(null)

  // Загрузка из localStorage
  const loadFromStorage = () => {
    try {
      const savedTasks = localStorage.getItem('tasks')
      const savedDarkMode = localStorage.getItem('darkMode')
      if (savedTasks) {
        tasks.value = JSON.parse(savedTasks)
      }
      if (savedDarkMode) {
        darkMode.value = JSON.parse(savedDarkMode)
      }
    } catch (e) {
      console.error('Error loading from storage:', e)
    }
  }

  // Сохранение в localStorage
  const saveToStorage = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
    localStorage.setItem('darkMode', JSON.stringify(darkMode.value))
  }

  // Добавление задачи
  const addTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      text: taskData.text,
      completed: false,
      priority: taskData.priority || 'medium',
      category: taskData.category || 'general',
      tags: taskData.tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    tasks.value.unshift(newTask)
    saveToStorage()
    return newTask
  }

  // Обновление задачи
  const updateTask = (id, updates) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      Object.assign(task, updates, { updatedAt: new Date().toISOString() })
      saveToStorage()
    }
  }

  // Переключение статуса
  const toggleTask = (id) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
      task.updatedAt = new Date().toISOString()
      saveToStorage()
    }
  }

  // Удаление задачи
  const deleteTask = (id) => {
    tasks.value = tasks.value.filter(t => t.id !== id)
    saveToStorage()
  }

  // Перемещение задачи (для drag-and-drop)
  const moveTask = (fromIndex, toIndex) => {
    const [removed] = tasks.value.splice(fromIndex, 1)
    tasks.value.splice(toIndex, 0, removed)
    saveToStorage()
  }

  // Переключение тёмной темы
  const toggleDarkMode = () => {
    darkMode.value = !darkMode.value
    saveToStorage()
    applyDarkMode()
  }

  // Применение тёмной темы
  const applyDarkMode = () => {
    if (darkMode.value) {
      document.documentElement.classList.add('dark-mode')
    } else {
      document.documentElement.classList.remove('dark-mode')
    }
  }

  // Фильтрация задач
  const filteredTasks = computed(() => {
    let result = [...tasks.value]
    
    if (filter.value === 'active') {
      result = result.filter(task => !task.completed)
    } else if (filter.value === 'completed') {
      result = result.filter(task => task.completed)
    }
    
    return result
  })

  // Статистика
  const stats = computed(() => {
    const total = tasks.value.length
    const completed = tasks.value.filter(t => t.completed).length
    const active = total - completed
    const byPriority = {
      high: tasks.value.filter(t => t.priority === 'high').length,
      medium: tasks.value.filter(t => t.priority === 'medium').length,
      low: tasks.value.filter(t => t.priority === 'low').length
    }
    return { total, active, completed, byPriority }
  })

  // Установка фильтра
  const setFilter = (newFilter) => {
    filter.value = newFilter
  }

  // Синхронизация с бэкендом (mock API)
  const syncWithBackend = async () => {
    isLoading.value = true
    error.value = null
    
    try {
      // Здесь будет реальный API вызов
      // Пример: await api.tasks.update(tasks.value)
      await new Promise(resolve => setTimeout(resolve, 500))
      console.log('Synced with backend')
    } catch (e) {
      error.value = 'Failed to sync with backend'
      console.error(e)
    } finally {
      isLoading.value = false
    }
  }

  return {
    tasks,
    filter,
    darkMode,
    isLoading,
    error,
    loadFromStorage,
    saveToStorage,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    moveTask,
    toggleDarkMode,
    applyDarkMode,
    filteredTasks,
    stats,
    setFilter,
    syncWithBackend
  }
})
