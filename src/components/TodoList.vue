<template>
  <div class="todo-list">
    <TransitionGroup name="fade">
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="$emit('toggle', $event)"
        @delete="$emit('delete', $event)"
      />
    </TransitionGroup>
    
    <div v-if="todos.length === 0" class="empty-state">
      <div class="empty-icon">📝</div>
      <p>{{ emptyMessage }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TodoItem from './TodoItem.vue'
import type { Todo } from '../stores/todoStore'
import { useTodoStore } from '../stores/todoStore'

interface Props {
  todos: Todo[]
}

defineProps<Props>()

defineEmits<{
  toggle: [id: string]
  delete: [id: string]
}>()

const todoStore = useTodoStore()

const emptyMessage = computed(() => {
  if (todoStore.searchQuery) {
    return '没有找到匹配的任务'
  }
  if (todoStore.filter === 'completed') {
    return '还没有完成的任务'
  }
  if (todoStore.filter === 'active') {
    return '太棒了！没有待办任务'
  }
  return '开始添加你的第一个任务吧！'
})
</script>

<style scoped>
.todo-list {
  min-height: 200px;
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--text-muted);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-md);
  opacity: 0.5;
}

.empty-state p {
  font-size: 1rem;
}
</style>
