"use client";

import { useState } from "react";

interface TaskFormProps {
  onAdd: (text: string, deadline: string | null) => void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [text, setText] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    onAdd(text, deadline || null);
    setText("");
    setDeadline("");
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-white p-6 rounded-2xl shadow-xl border border-stone-200 flex flex-col gap-4 max-w-md w-full mx-auto mb-10 transition-all focus-within:shadow-2xl focus-within:-translate-y-1"
    >
      <h2 className="text-xl font-bold text-stone-800 tracking-tight">New Sticky Note</h2>
      
      <div className="flex flex-col gap-1">
        <label htmlFor="task" className="text-sm font-semibold text-stone-500">What do you need to do?</label>
        <input
          id="task"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. Finish physics assignment..."
          className="w-full bg-stone-100 border-none rounded-xl p-3 text-stone-800 placeholder-stone-400 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition-shadow"
          autoFocus
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="deadline" className="text-sm font-semibold text-stone-500">Deadline (Optional)</label>
        <input
          id="deadline"
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="w-full bg-stone-100 border-none rounded-xl p-3 text-stone-800 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition-shadow"
        />
      </div>

      <button 
        type="submit" 
        disabled={!text.trim()}
        className="mt-2 w-full bg-yellow-400 hover:bg-yellow-500 text-stone-900 font-bold py-3 rounded-xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
      >
        Stick it!
      </button>
    </form>
  );
}
