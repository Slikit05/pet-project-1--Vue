<template>
  <li class="task-item" :class="{ 'completed': task.completed }">
    <div class="task-content">
      <input
        type="checkbox"
        :checked="task.completed"
        @change="toggleTask"
        class="task-checkbox"
      />
      <span class="task-text">{{ task.text }}</span>
    </div>
    <button @click="deleteTask" class="delete-btn" title="Удалить задачу">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
      </svg>
    </button>
  </li>
</template>

<script setup>
const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle-task', 'delete-task'])

const toggleTask = () => {
  emit('toggle-task', props.task.id)
}

const deleteTask = () => {
  emit('delete-task', props.task.id)
}
</script>

<style scoped>
.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: white;
  border-radius: 10px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.task-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.task-item.completed {
  opacity: 0.7;
}

.task-content {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
}

.task-checkbox {
  width: 22px;
  height: 22px;
  cursor: pointer;
  accent-color: #4f46e5;
}

.task-text {
  font-size: 16px;
  color: #1f2937;
  transition: all 0.3s ease;
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: #9ca3af;
}

.delete-btn {
  padding: 8px;
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;
  opacity: 0.6;
}

.delete-btn:hover {
  background-color: #fee2e2;
  opacity: 1;
}
</style>
