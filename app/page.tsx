import { getTodos } from './actions/todo'
import AddTodo from '@/components/AddTodo'
import TodoItem from '@/components/TodoItem'

export default async function Home() {
  const todos = await getTodos()
  const completed = todos.filter(t => t.completed).length
  const total = todos.length

  return (
    <main className="min-h-screen bg-blue-400 py-12 px-4" dir="rtl">
      <div className="max-w-lg mx-auto">
        <div className="mb-8">
          <h1 className=" mb-3 text-4xl text-center font-bold text-gray-900">📝 My Tasks</h1>
          <p className="text-gray-500 mt-1">{completed} completed task {total} from </p>
          <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: total ? `${(completed / total) * 100}%` : '0%' }}
            />
          </div>
        </div>

        <AddTodo />

        <div className="flex flex-col gap-3">
          {todos.length === 0 ? (
            <p className="text-center text-black py-12"> 🎯There are no Tasks </p>
          ) : (
            todos.map(todo => <TodoItem key={todo.id} todo={todo} />)
          )}
        </div>
      </div>
    </main>
  )
}