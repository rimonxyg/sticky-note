"use client";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { useTasks } from "@/hooks/useTasks";

export default function Home() {
  const { tasks, isLoaded, addTask, removeTask } = useTasks();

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

      {/* Task List / Empty State */}
      {!isLoaded ? (
        <div className="mt-12 text-center text-stone-400 font-medium animate-pulse">
          Loading your sticky notes...
        </div>
      ) : tasks.length === 0 ? (
        <div className="mt-12 text-center text-stone-400 font-medium">
          Nothing due — you're all caught up!
        </div>
      ) : (
        <TaskList tasks={tasks} onRemove={removeTask} />
      )}
    </main>
  );
}
