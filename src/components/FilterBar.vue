<template>
  <div class="filter-bar card">
    <div class="filter-section">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          v-model="todoStore.searchQuery"
          type="text"
          placeholder="搜索任务或标签..."
          class="input search-input"
        />
      </div>
    </div>
    
    <div class="filter-section">
      <div class="filter-group">
        <button
          v-for="f in filters"
          :key="f.value"
          @click="todoStore.filter = f.value"
          class="btn btn-filter"
          :class="{ active: todoStore.filter === f.value }"
        >
          {{ f.label }}
        </button>
      </div>
      
      <div class="filter-group">
        <button
          v-for="p in priorities"
          :key="p.value"
          @click="todoStore.priorityFilter = p.value"
          class="btn btn-filter"
          :class="{ active: todoStore.priorityFilter === p.value }"
        >
          {{ p.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTodoStore } from '../stores/todoStore'
import type { FilterType, PriorityFilter } from '../stores/todoStore'

const todoStore = useTodoStore()

const filters: { label: string; value: FilterType }[] = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'active' },
  { label: '已完成', value: 'completed' }
]

const priorities: { label: string; value: PriorityFilter }[] = [
  { label: '所有优先级', value: 'all' },
  { label: '🔵 低', value: 'low' },
  { label: '🟠 中', value: 'medium' },
  { label: '🔴 高', value: 'high' }
]
</script>

<style scoped>
.filter-bar {
  margin-bottom: var(--spacing-lg);
}

.filter-section {
  margin-bottom: var(--spacing-md);
}

.filter-section:last-child {
  margin-bottom: 0;
}

.search-box {
  position: relative;
}

.search-icon {
  position: absolute;
  left: var(--spacing-md);
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding-left: calc(var(--spacing-md) * 2.5);
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-sm);
}

.btn-filter {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--bg-secondary);
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  font-size: 0.875rem;
}

.btn-filter:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  transform: none;
  box-shadow: none;
}

.btn-filter.active {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}
</style>
