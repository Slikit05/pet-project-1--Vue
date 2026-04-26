<template>
  <div class="task-filters">
    <button
      v-for="filter in filters"
      :key="filter.value"
      @click="selectFilter(filter.value)"
      class="filter-btn"
      :class="{ 'active': currentFilter === filter.value }"
    >
      {{ filter.label }}
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  currentFilter: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['filter-change'])

const filters = [
  { label: 'Все', value: 'all' },
  { label: 'Активные', value: 'active' },
  { label: 'Завершенные', value: 'completed' }
]

const selectFilter = (filterValue) => {
  emit('filter-change', filterValue)
}
</script>

<style scoped>
.task-filters {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  background-color: white;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: #4f46e5;
  color: #4f46e5;
}

.filter-btn.active {
  background-color: #4f46e5;
  color: white;
  border-color: #4f46e5;
}
</style>
