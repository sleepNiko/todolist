<template>
  <div class="app">
    <div class="container">
      <!-- Header -->
      <header class="header">
        <h1 class="app-title">✨ 我的待办清单</h1>
        <div class="stats">
          <div class="stat-item">
            <span class="stat-value">{{ todoStore.stats.active }}</span>
            <span class="stat-label">进行中</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ todoStore.stats.completed }}</span>
            <span class="stat-label">已完成</span>
          </div>
          <div class="stat-item" v-if="todoStore.stats.highPriority > 0">
            <span class="stat-value high-priority">{{ todoStore.stats.highPriority }}</span>
            <span class="stat-label">高优先级</span>
          </div>
        </div>
      </header>

      <!-- Input -->
      <TodoInput />

      <!-- Filter -->
      <FilterBar />

      <!-- List -->
      <TodoList
        :todos="todoStore.filteredTodos"
        @toggle="handleToggle"
        @delete="handleDelete"
      />

      <!-- Footer -->
      <footer class="footer" v-if="todoStore.stats.total > 0">
        <div class="footer-info">
          共 {{ todoStore.stats.total }} 个任务
        </div>
        <button
          v-if="todoStore.stats.completed > 0"
          @click="handleClearCompleted"
          class="btn btn-danger btn-sm"
        >
          清除已完成
        </button>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTodoStore } from './stores/todoStore'
import TodoInput from './components/TodoInput.vue'
import FilterBar from './components/FilterBar.vue'
import TodoList from './components/TodoList.vue'

const todoStore = useTodoStore()

onMounted(async () => {
  await todoStore.loadTodos()
})

const handleToggle = async (id: string) => {
  await todoStore.toggleTodo(id)
}

const handleDelete = async (id: string) => {
  await todoStore.deleteTodo(id)
}

const handleClearCompleted = async () => {
  if (confirm('确定要清除所有已完成的任务吗？')) {
    await todoStore.clearCompleted()
  }
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  padding: var(--spacing-lg) 0;
}

.header {
  text-align: center;
  margin-bottom: var(--spacing-xl);
}

.app-title {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary) 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--spacing-lg);
  animation: fadeIn 0.6s ease;
}

.stats {
  display: flex;
  justify-content: center;
  gap: var(--spacing-xl);
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  min-width: 80px;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary);
}

.stat-value.high-priority {
  color: var(--color-danger);
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: var(--spacing-xs);
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--border-color);
}

.footer-info {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.btn-sm {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .app-title {
    font-size: 2rem;
  }
  
  .stats {
    gap: var(--spacing-sm);
  }
  
  .stat-item {
    min-width: 60px;
  }
}
</style>