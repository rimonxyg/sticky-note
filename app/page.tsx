"use client";

import TaskForm from "@/components/TaskForm";
import { useTasks } from "@/hooks/useTasks";

export default function Home() {
  const { tasks, isLoaded, addTask } = useTasks();

  return (
    <main className="p-4 sm:p-8 max-w-4xl mx-auto min-h-screen">
      <header className="mb-10 mt-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2 text-stone-900 drop-shadow-sm">
          StickyTask
        </h1>
        <p className="text-lg text-stone-500 font-medium">Never forget a deadline again.</p>
      </header>

      {/* Task Creation Form */}
      <TaskForm onAdd={addTask} />

      {/* Placeholder for Task List (Phase 3) */}
      <div className="mt-12 text-center text-stone-400 font-medium">
        {isLoaded ? `You have ${tasks.length} tasks (List UI coming in Phase 3)` : "Loading..."}
      </div>
    </main>
  );
}
