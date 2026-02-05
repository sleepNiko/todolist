import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Store } from '@tauri-apps/plugin-store'

export interface Todo {
    id: string
    title: string
    completed: boolean
    priority: 'low' | 'medium' | 'high'
    dueDate?: string
    tags: string[]
    createdAt: string
}

export type FilterType = 'all' | 'active' | 'completed'
export type PriorityFilter = 'all' | 'low' | 'medium' | 'high'

export const useTodoStore = defineStore('todo', () => {
    const todos = ref<Todo[]>([])
    const filter = ref<FilterType>('all')
    const priorityFilter = ref<PriorityFilter>('all')
    const searchQuery = ref('')
    let store: Store | null = null

    // 初始化 Store
    const initStore = async () => {
        if (!store) {
            store = await Store.load('todos.json')
        }
        return store
    }

    // 加载数据
    const loadTodos = async () => {
        const storeInstance = await initStore()
        const savedTodos = await storeInstance.get<Todo[]>('todos')
        if (savedTodos) {
            todos.value = savedTodos
        }
    }

    // 保存数据
    const saveTodos = async () => {
        const storeInstance = await initStore()
        await storeInstance.set('todos', todos.value)
        await storeInstance.save()
    }

    // 计算属性：过滤后的任务
    const filteredTodos = computed(() => {
        let result = todos.value

        // 按完成状态过滤
        if (filter.value === 'active') {
            result = result.filter(todo => !todo.completed)
        } else if (filter.value === 'completed') {
            result = result.filter(todo => todo.completed)
        }

        // 按优先级过滤
        if (priorityFilter.value !== 'all') {
            result = result.filter(todo => todo.priority === priorityFilter.value)
        }

        // 搜索过滤
        if (searchQuery.value) {
            const query = searchQuery.value.toLowerCase()
            result = result.filter(todo =>
                todo.title.toLowerCase().includes(query) ||
                todo.tags.some(tag => tag.toLowerCase().includes(query))
            )
        }

        return result
    })

    // 统计数据
    const stats = computed(() => ({
        total: todos.value.length,
        active: todos.value.filter(t => !t.completed).length,
        completed: todos.value.filter(t => t.completed).length,
        highPriority: todos.value.filter(t => t.priority === 'high' && !t.completed).length
    }))

    // 添加任务
    const addTodo = async (title: string, priority: Todo['priority'] = 'medium', dueDate?: string, tags: string[] = []) => {
        const newTodo: Todo = {
            id: Date.now().toString(),
            title,
            completed: false,
            priority,
            dueDate,
            tags,
            createdAt: new Date().toISOString()
        }
        todos.value.unshift(newTodo)
        await saveTodos()
    }

    // 切换完成状态
    const toggleTodo = async (id: string) => {
        const todo = todos.value.find(t => t.id === id)
        if (todo) {
            todo.completed = !todo.completed
            await saveTodos()
        }
    }

    // 删除任务
    const deleteTodo = async (id: string) => {
        const index = todos.value.findIndex(t => t.id === id)
        if (index !== -1) {
            todos.value.splice(index, 1)
            await saveTodos()
        }
    }

    // 更新任务
    const updateTodo = async (id: string, updates: Partial<Todo>) => {
        const todo = todos.value.find(t => t.id === id)
        if (todo) {
            Object.assign(todo, updates)
            await saveTodos()
        }
    }

    // 清除已完成任务
    const clearCompleted = async () => {
        todos.value = todos.value.filter(t => !t.completed)
        await saveTodos()
    }

    return {
        todos,
        filter,
        priorityFilter,
        searchQuery,
        filteredTodos,
        stats,
        loadTodos,
        addTodo,
        toggleTodo,
        deleteTodo,
        updateTodo,
        clearCompleted
    }
})
