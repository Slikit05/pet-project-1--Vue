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
    <div class="stat-divider"></div>
    <div class="stat-item priority-stat">
      <span class="stat-value high" :title="`Высокий: ${byPriority?.high || 0}`">🔴 {{ byPriority?.high || 0 }}</span>
      <span class="stat-label">Высокий</span>
    </div>
    <div class="stat-item priority-stat">
      <span class="stat-value medium" :title="`Средний: ${byPriority?.medium || 0}`">🟡 {{ byPriority?.medium || 0 }}</span>
      <span class="stat-label">Средний</span>
    </div>
    <div class="stat-item priority-stat">
      <span class="stat-value low" :title="`Низкий: ${byPriority?.low || 0}`">🟢 {{ byPriority?.low || 0 }}</span>
      <span class="stat-label">Низкий</span>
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
  },
  byPriority: {
    type: Object,
    default: () => ({ high: 0, medium: 0, low: 0 })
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
  flex-wrap: wrap;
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

.stat-value.high {
  color: #fca5a5;
}

.stat-value.medium {
  color: #fcd34d;
}

.stat-value.low {
  color: #86efac;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
  margin-top: 4px;
}

.stat-divider {
  width: 2px;
  background: rgba(255, 255, 255, 0.3);
  margin: 0 8px;
}

.priority-stat .stat-value {
  font-size: 20px;
}

@media (max-width: 640px) {
  .stat-divider {
    display: none;
  }
  
  .priority-stat {
    display: none;
  }
}
</style>
