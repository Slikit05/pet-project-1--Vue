<template>
  <div class="task-stats">
    <div class="stat-item">
      <span class="stat-value">{{ total }}</span>
      <span class="stat-label">Всего задач</span>
    </div>
    <div class="stat-item">
      <span class="stat-value active">{{ active }}</span>
      <span class="stat-label">Активных</span>
    </div>
    <div class="stat-item">
      <span class="stat-value completed">{{ completed }}</span>
      <span class="stat-label">Завершенных</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  total: {
    type: Number,
    required: true
  },
  active: {
    type: Number,
    required: true
  },
  completed: {
    type: Number,
    required: true
  }
})
</script>

<style scoped>
.task-stats {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
}

.stat-value.active {
  color: #fbbf24;
}

.stat-value.completed {
  color: #34d399;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
  margin-top: 4px;
}
</style>
