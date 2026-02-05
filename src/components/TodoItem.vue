<template>
  <div class="todo-item card" :class="{ completed: todo.completed }">
    <div class="todo-content">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="$emit('toggle', todo.id)"
        class="checkbox"
      />
      
      <div class="todo-details">
        <div class="todo-title">{{ todo.title }}</div>
        
        <div class="todo-meta">
          <span class="priority-badge" :class="`priority-${todo.priority}`">
            {{ priorityText }}
          </span>
          
          <span v-if="todo.dueDate" class="due-date" :class="{ overdue: isOverdue }">
            📅 {{ formattedDueDate }}
          </span>
          
          <span v-for="tag in todo.tags" :key="tag" class="tag">
            #{{ tag }}
          </span>
        </div>
      </div>
    </div>
    
    <div class="todo-actions">
      <button @click="$emit('delete', todo.id)" class="btn btn-icon delete-btn" title="删除">
        🗑️
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Todo } from '../stores/todoStore'

interface Props {
  todo: Todo
}

const props = defineProps<Props>()

defineEmits<{
  toggle: [id: string]
  delete: [id: string]
}>()

const priorityText = computed(() => {
  const map = { low: '低', medium: '中', high: '高' }
  return map[props.todo.priority]
})

const formattedDueDate = computed(() => {
  if (!props.todo.dueDate) return ''
  const date = new Date(props.todo.dueDate)
  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
})

const isOverdue = computed(() => {
  if (!props.todo.dueDate || props.todo.completed) return false
  return new Date(props.todo.dueDate) < new Date()
})
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  animation: fadeIn 0.3s ease;
  cursor: pointer;
  user-select: none;
}

.todo-item.completed {
  opacity: 0.6;
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: var(--text-muted);
}

.todo-content {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  flex: 1;
}

.checkbox {
  width: 20px;
  height: 20px;
  margin-top: 2px;
  cursor: pointer;
  accent-color: var(--color-primary);
}

.todo-details {
  flex: 1;
}

.todo-title {
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: var(--spacing-xs);
  color: var(--text-primary);
  word-break: break-word;
}

.todo-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  font-size: 0.75rem;
}

.priority-badge {
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  color: white;
}

.priority-low {
  background: var(--priority-low);
}

.priority-medium {
  background: var(--priority-medium);
}

.priority-high {
  background: var(--priority-high);
}

.due-date {
  color: var(--text-secondary);
}

.due-date.overdue {
  color: var(--color-danger);
  font-weight: 600;
}

.tag {
  color: var(--color-primary);
  background: rgba(102, 126, 234, 0.1);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
}

.todo-actions {
  display: flex;
  gap: var(--spacing-xs);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.todo-item:hover .todo-actions {
  opacity: 1;
}

.delete-btn:hover {
  color: var(--color-danger);
  background: rgba(245, 101, 101, 0.1);
}

@media (max-width: 768px) {
  .todo-actions {
    opacity: 1;
  }
}
</style>
