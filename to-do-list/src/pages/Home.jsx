import { useState, useEffect } from 'react'
import Todolist from '../components/ToDoList'

const STORAGE_KEY = 'todo-app:tasks'

const Home = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'completed'

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    const text = input.trim()
    if (!text) return
    setTasks([...tasks, { id: Date.now(), text, completed: false }])
    setInput('')
  }

  const editTask = (id, newText) => {
    const text = newText.trim()
    if (!text) return

    setTasks(tasks.map(t => (
      t.id === id ? { ...t, text } : t
    )))
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const deleteallTask = () => {
    setTasks([])
  }

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  const visibleTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = tasks.filter(t => !t.completed).length

  return (
    <main className="w-full max-w-xl p-4 m-auto mt-8 bg-gray-100 rounded-2xl shadow-md">
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-4">
        My To-Do List
      </h1>

      <div className="flex items-center justify-center gap-2 mb-4">
        <input
          className="flex-1 p-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Add your task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addTask}
          className="px-4 py-2 rounded-xl bg-green-500 hover:bg-green-700 text-white font-semibold cursor-pointer"
        >
          ADD
        </button>
      </div>

      <div className="flex justify-center gap-2 mb-3 text-sm">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full capitalize ${
              filter === f
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <section>
        <Todolist
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </section>

      {tasks.length > 0 && (
        <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
          <span>{activeCount} task{activeCount !== 1 && 's'} left</span>
          <button
            onClick={clearCompleted}
            className="hover:text-red-600 cursor-pointer"
          >
            Clear completed
          </button>
          <button
            onClick={deleteallTask}
            className="hover:text-red-600 cursor-pointer border p-2 "
          >
            Clear All
          </button>
        </div>
      )}
    </main>
  )
}

export default Home