'use client'

import { useState } from 'react'
import { addTodo } from '@/app/actions/todo'

export default function AddTodo() {
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await addTodo(title)
    setTitle('')
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6 text-black">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add New Task"
        className="flex-1 px-4 py-3 rounded-xl border border-black focus:outline-none focus:ring-2 focus:ring-black"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 cursor-pointer active:bg-indigo-600 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-medium transition-colors disabled:opacity-50"
      >
        {loading ? '...' : '+ Add  '}
      </button>
    </form>
  )
}