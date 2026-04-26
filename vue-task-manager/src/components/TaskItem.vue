<template>
  <li 
    class="task-item" 
    :class="{ 
      'completed': task.completed,
      'dragging': isDragging,
      'drag-over': isDragOver
    }"
    draggable
    @dragstart="handleDragStart"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
    @dragend="handleDragEnd"
  >
    <div class="drag-handle">⋮⋮</div>
    
    <div class="task-content">
      <input
        type="checkbox"
        :checked="task.completed"
        @change="toggleTask"
        class="task-checkbox"
      />
      
      <div class="task-main">
        <span class="task-text">{{ task.text }}</span>
        
        <div class="task-meta">
          <span 
            class="priority-badge" 
            :style="{ backgroundColor: priorityColor }"
            :title="`Приоритет: ${priorityName}`"
          >
            {{ priorityIcon }}
          </span>
          
          <span 
            class="category-badge"
            :style="{ backgroundColor: categoryColor }"
            :title="`Категория: ${categoryName}`"
          >
            {{ categoryIcon }}
          </span>
          
          <span v-for="tag in task.tags" :key="tag" class="tag-badge-small">
            {{ tag }}
          </span>
        </div>
      </div>
    </div>
    
    <div class="task-actions">
      <button @click="enableEdit" class="edit-btn" title="Редактировать">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
        </svg>
      </button>
      <button @click="deleteTask" class="delete-btn" title="Удалить задачу">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
        </svg>
      </button>
    </div>
    
    <!-- Модальное окно редактирования -->
    <div v-if="isEditing" class="edit-modal-overlay" @click.self="cancelEdit">
      <div class="edit-modal">
        <h3>Редактировать задачу</h3>
        <input
          v-model="editText"
          type="text"
          class="edit-input"
          placeholder="Текст задачи"
        />
        <select v-model="editPriority" class="edit-select">
          <option value="low">🟢 Низкий</option>
          <option value="medium">🟡 Средний</option>
          <option value="high">🔴 Высокий</option>
        </select>
        <select v-model="editCategory" class="edit-select">
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.icon }} {{ cat.name }}
          </option>
        </select>
        <div class="edit-actions">
          <button @click="cancelEdit" class="cancel-btn">Отмена</button>
          <button @click="saveEdit" class="save-btn">Сохранить</button>
        </div>
      </div>
    </div>
  </li>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useDragAndDrop } from '../composables/useDragAndDrop'
import { categories, priorities } from '../composables/useTaskOptions'

const props = defineProps({
  task: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['toggle-task', 'delete-task', 'update-task', 'move-task'])

const isEditing = ref(false)
const editText = ref('')
const editPriority = ref('')
const editCategory = ref('')

const isDragging = ref(false)
const isDragOver = ref(false)

const onMove = (fromIndex, toIndex) => {
  emit('move-task', fromIndex, toIndex)
}

const dragAndDrop = useDragAndDrop(onMove)

// Обработка drag событий с флагами
const handleDragStart = (event) => {
  isDragging.value = true
  dragAndDrop.handleDragStart(event, props.index)
}

const handleDragOver = (event) => {
  isDragOver.value = true
  dragAndDrop.handleDragOver(event, props.index)
}

const handleDragLeave = () => {
  isDragOver.value = false
  dragAndDrop.handleDragLeave()
}

const handleDrop = (event) => {
  isDragOver.value = false
  dragAndDrop.handleDrop(event, props.index)
}

const handleDragEnd = (event) => {
  isDragging.value = false
  dragAndDrop.handleDragEnd(event)
}

const priorityData = computed(() => 
  priorities.find(p => p.id === props.task.priority) || priorities[1]
)
const categoryData = computed(() => 
  categories.find(c => c.id === props.task.category) || categories[0]
)

const priorityColor = computed(() => priorityData.value.color)
const priorityName = computed(() => priorityData.value.name)
const priorityIcon = computed(() => priorityData.value.icon)

const categoryColor = computed(() => categoryData.value.color)
const categoryName = computed(() => categoryData.value.name)
const categoryIcon = computed(() => categoryData.value.icon)

const toggleTask = () => {
  emit('toggle-task', props.task.id)
}

const deleteTask = () => {
  emit('delete-task', props.task.id)
}

const enableEdit = () => {
  editText.value = props.task.text
  editPriority.value = props.task.priority
  editCategory.value = props.task.category
  isEditing.value = true
}

const cancelEdit = () => {
  isEditing.value = false
}

const saveEdit = () => {
  if (editText.value.trim()) {
    emit('update-task', props.task.id, {
      text: editText.value.trim(),
      priority: editPriority.value,
      category: editCategory.value
    })
    isEditing.value = false
  }
}
</script>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background-color: white;
  border-radius: 10px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  cursor: grab;
}

.task-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.task-item.completed {
  opacity: 0.7;
}

.task-item.dragging {
  opacity: 0.5;
  transform: scale(1.02);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.task-item.drag-over {
  border-top: 3px solid var(--primary);
}

.drag-handle {
  color: var(--text-secondary);
  font-size: 18px;
  cursor: grab;
  user-select: none;
  opacity: 0.5;
}

.task-item:hover .drag-handle {
  opacity: 1;
}

.task-content {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  flex: 1;
}

.task-checkbox {
  width: 22px;
  height: 22px;
  cursor: pointer;
  accent-color: var(--primary);
  margin-top: 2px;
}

.task-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-text {
  font-size: 16px;
  color: var(--text-primary);
  transition: all 0.3s ease;
  word-break: break-word;
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: var(--text-secondary);
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.priority-badge,
.category-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-size: 12px;
  color: white;
}

.tag-badge-small {
  display: inline-block;
  padding: 2px 8px;
  font-size: 11px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
}

.task-actions {
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.task-item:hover .task-actions {
  opacity: 1;
}

.edit-btn,
.delete-btn {
  padding: 8px;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.edit-btn {
  color: var(--primary);
}

.edit-btn:hover {
  background-color: #e0e7ff;
}

.delete-btn {
  color: var(--danger);
}

.delete-btn:hover {
  background-color: #fee2e2;
}

/* Edit Modal */
.edit-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.edit-modal {
  background: white;
  padding: 24px;
  border-radius: 12px;
  min-width: 320px;
  max-width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.edit-modal h3 {
  margin: 0 0 16px;
  color: var(--text-primary);
  font-size: 18px;
}

.edit-input,
.edit-select {
  width: 100%;
  padding: 12px;
  margin-bottom: 12px;
  font-size: 14px;
  border: 2px solid var(--border);
  border-radius: 8px;
  outline: none;
  transition: all 0.3s ease;
}

.edit-input:focus,
.edit-select:focus {
  border-color: var(--primary);
}

.edit-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 16px;
}

.cancel-btn,
.save-btn {
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn {
  background: var(--border);
  color: var(--text-secondary);
}

.cancel-btn:hover {
  background: #d1d5db;
}

.save-btn {
  background: var(--primary);
  color: white;
}

.save-btn:hover {
  background: var(--primary-dark);
}
</style>
