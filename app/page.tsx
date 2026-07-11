import { getTodos } from "./actions/todo";
import Header from "@/components/Header";
import StatsCards from "@/components/StatsCards";
import ProgressBar from "@/components/ProgressBar";
import AddTodo from "@/components/AddTodo";
import TodoItem from "@/components/TodoItem";
import EmptyState from "@/components/EmptyState";

export default async function Home() {
  const todos = await getTodos();

  const completed = todos.filter((t) => t.completed).length;
  const total = todos.length;

  const today = new Date();

const day = today.toLocaleDateString("en-US", {
  weekday: "long",
});

const date = today.toLocaleDateString("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

  return (
    <main className="min-h-screen bg-linear-to-br from-indigo-100 via-sky-50 to-white">
      <div className="max-w-6xl mx-auto px-6 py-10">

        <Header day={day} date={date} />

        <StatsCards
          total={total}
          completed={completed}
        />

        <ProgressBar
          total={total}
          completed={completed}
        />

        <AddTodo />

        <div className="mt-8 flex flex-col gap-5">
          {todos.length === 0 ? (
            <EmptyState />
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
              />
            ))
          )}
        </div>

      </div>
    </main>
  );
}