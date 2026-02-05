<template>
  <div class="todo-input-container">
    <div class="input-row">
      <input
        v-model="title"
        @keyup.enter="handleAdd"
        type="text"
        placeholder="添加新任务..."
        class="input todo-input"
      />
      <select v-model="priority" class="input priority-select">
        <option value="low">低优先级</option>
        <option value="medium">中优先级</option>
        <option value="high">高优先级</option>
      </select>
      <button @click="handleAdd" class="btn btn-primary add-btn">
        ➕ 添加
      </button>
    </div>
    
    <div v-if="showAdvanced" class="advanced-options">
      <input
        v-model="dueDate"
        type="date"
        class="input"
        placeholder="截止日期"
      />
      <input
        v-model="tagsInput"
        type="text"
        class="input"
        placeholder="标签（用逗号分隔）"
      />
    </div>
    
    <button @click="showAdvanced = !showAdvanced" class="btn btn-icon toggle-advanced">
      {{ showAdvanced ? '▲ 隐藏高级选项' : '▼ 更多选项' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'
import type { Todo } from '../stores/todoStore'

const todoStore = useTodoStore()

const title = ref('')
const priority = ref<Todo['priority']>('medium')
const dueDate = ref('')
const tagsInput = ref('')
const showAdvanced = ref(false)

const handleAdd = async () => {
  if (!title.value.trim()) return
  
  const tags = tagsInput.value
    ? tagsInput.value.split(',').map(t => t.trim()).filter(Boolean)
    : []
  
  await todoStore.addTodo(
    title.value.trim(),
    priority.value,
    dueDate.value || undefined,
    tags
  )
  
  // 重置表单
  title.value = ''
  priority.value = 'medium'
  dueDate.value = ''
  tagsInput.value = ''
  showAdvanced.value = false
}
</script>

<style scoped>
.todo-input-container {
  margin-bottom: var(--spacing-xl);
}

.input-row {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
}

.todo-input {
  flex: 1;
  font-size: 1rem;
  padding: var(--spacing-md);
}

.priority-select {
  width: 140px;
  font-size: 0.875rem;
}

.add-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  font-size: 1rem;
  white-space: nowrap;
}

.advanced-options {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
  animation: slideIn 0.3s ease;
}

.toggle-advanced {
  font-size: 0.75rem;
  color: var(--text-secondary);
  padding: var(--spacing-xs) var(--spacing-sm);
}

.toggle-advanced:hover {
  background: var(--bg-tertiary);
  transform: none;
  box-shadow: none;
}

@media (max-width: 768px) {
  .input-row {
    flex-direction: column;
  }
  
  .priority-select {
    width: 100%;
  }
}
</style>
