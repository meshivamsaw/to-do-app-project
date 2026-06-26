import { useState } from 'react'

const Todolist = ({ tasks, onToggle, onDelete, onEdit }) => {
  const [editingId, setEditingId] = useState(null)
  const [editInput, setEditInput] = useState('')

  const startEditing = (task) => {
    setEditingId(task.id)
    setEditInput(task.text)
  }

  const cancelEditing = () => {
    setEditingId(null)
    setEditInput('')
  }

  const saveEdit = (id) => {
    const text = editInput.trim()
    if (!text) return

    onEdit(id, text)
    cancelEditing()
  }

  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-500 py-6">No tasks here yet.</p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => {
        const isEditing = editingId === task.id

        return (
          <li
            key={task.id}
            className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl shadow-sm"
          >
            {isEditing ? (
              <>
                <input
                  className="flex-1 p-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={editInput}
                  onChange={(e) => setEditInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit(task.id)
                    if (e.key === 'Escape') cancelEditing()
                  }}
                  autoFocus
                />
                <button
                  onClick={() => saveEdit(task.id)}
                  className="text-green-600 hover:text-green-800 cursor-pointer px-2"
                >
                  Save
                </button>
                <button
                  onClick={cancelEditing}
                  className="text-gray-500 hover:text-gray-700 cursor-pointer px-2"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <label className="flex items-center gap-3 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    className="w-4 h-4 accent-green-500 cursor-pointer"
                  />
                  <span
                    className={task.completed ? 'line-through text-gray-400' : ''}
                  >
                    {task.text}
                  </span>
                </label>
                <button
                  onClick={() => startEditing(task)}
                  className="text-blue-500 hover:text-blue-700 cursor-pointer px-2"
                  aria-label="Edit task"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="text-red-500 hover:text-red-700 cursor-pointer px-2"
                  aria-label="Delete task"
                >
                  ✕
                </button>
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default Todolist