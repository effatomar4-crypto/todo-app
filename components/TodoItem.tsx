"use client";

import { motion } from "framer-motion";
import { CalendarDays, Trash2, CheckCircle2 } from "lucide-react";
import { Todo } from "@/types/todo";
import { toggleTodo, deleteTodo } from "@/app/actions/todo";

export default function TodoItem({
  todo,
}: {
  todo: Todo;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      whileHover={{ scale: 1.01 }}
      className="bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all p-5"
    >
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-5">

          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() =>
              toggleTodo(todo.id, todo.completed)
            }
            className="w-6 h-6 accent-indigo-600 cursor-pointer"
          />

          <div>

            <h2
              className={`text-lg font-semibold transition ${
                todo.completed
                  ? "line-through text-gray-400"
                  : "text-gray-800"
              }`}
            >
              {todo.title}
            </h2>

            <div className="flex items-center gap-2 text-gray-400 mt-1">

              <CalendarDays size={16} />

              <span className="text-sm">
                Today
              </span>

            </div>

          </div>

        </div>

        <div className="flex items-center gap-3">

          {todo.completed && (
            <div className="flex items-center gap-1 text-green-600 bg-green-100 px-3 py-2 rounded-full">

              <CheckCircle2 size={18} />

              <span className="text-sm">
                Done
              </span>

            </div>
          )}

          <button
            onClick={() => deleteTodo(todo.id)}
            className="w-11 h-11 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition flex items-center justify-center cursor-pointer"
          >
            <Trash2 size={18} />
          </button>

        </div>

      </div>
    </motion.div>
  );
}