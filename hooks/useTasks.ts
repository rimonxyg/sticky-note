import { useState, useEffect } from "react";

export interface Task {
  id: string;
  text: string;
  deadline: string | null; // ISO string or null
  createdAt: string;
}

const STORAGE_KEY = "stickytask_data";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to parse tasks from local storage", e);
      // Graceful fallback to empty array
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (text: string, deadline: string | null = null) => {
    if (!text.trim()) return;
    
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: text.trim(),
      deadline,
      createdAt: new Date().toISOString(),
    };
    
    setTasks((prev) => [...prev, newTask]);
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    tasks,
    isLoaded,
    addTask,
    removeTask,
  };
}
