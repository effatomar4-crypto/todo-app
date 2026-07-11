"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { addTodo } from "@/app/actions/todo";

export default function AddTodo() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) return;

    setLoading(true);

    await addTodo(title);

    setTitle("");

    setLoading(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl shadow-xl border border-gray-100 p-4 flex gap-4 items-center"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="✨ What are you planning today?"
        className="flex-1 bg-gray-50 text-black rounded-2xl px-5 py-4 outline-none border border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
      />

      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 px-7 py-4 rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition disabled:opacity-50 cursor-pointer"
      >
        <Plus size={20} />

        {loading ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}