'use client'

import { Todo } from '@/types/todo'
import { toggleTodo, deleteTodo } from '@/app/actions/todo'

export default function TodoItem({ todo }: { todo: Todo }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 group hover:border-indigo-200 transition-all">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id, todo.completed)}
        className="w-5 h-5 accent-indigo-600 cursor-pointer"
      />
      <span className={`flex-1 text-gray-800 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
        {todo.title}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all"
      >
        🗑️
      </button>
    </div>
  )
}