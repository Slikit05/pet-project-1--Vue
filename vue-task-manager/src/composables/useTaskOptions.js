import { ref } from 'vue'

export const categories = [
  { id: 'general', name: 'Общее', color: '#6b7280', icon: '📋' },
  { id: 'work', name: 'Работа', color: '#4f46e5', icon: '💼' },
  { id: 'personal', name: 'Личное', color: '#ec4899', icon: '🏠' },
  { id: 'shopping', name: 'Покупки', color: '#10b981', icon: '🛒' },
  { id: 'health', name: 'Здоровье', color: '#ef4444', icon: '❤️' },
  { id: 'education', name: 'Обучение', color: '#f59e0b', icon: '📚' }
]

export const priorities = [
  { id: 'low', name: 'Низкий', color: '#10b981', icon: '🟢' },
  { id: 'medium', name: 'Средний', color: '#f59e0b', icon: '🟡' },
  { id: 'high', name: 'Высокий', color: '#ef4444', icon: '🔴' }
]

export function useTaskOptions() {
  const getCategoryById = (id) => categories.find(c => c.id === id) || categories[0]
  const getPriorityById = (id) => priorities.find(p => p.id === id) || priorities[1]
  
  return {
    categories,
    priorities,
    getCategoryById,
    getPriorityById
  }
}
