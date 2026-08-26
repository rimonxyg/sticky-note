import { Task } from "@/hooks/useTasks";
import { useMemo } from "react";

interface TaskListProps {
  tasks: Task[];
  onRemove: (id: string) => void;
}

export default function TaskList({ tasks, onRemove }: TaskListProps) {
  // Sort tasks: soonest deadline first, no deadline at the bottom.
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (!a.deadline && !b.deadline) return 0;
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  }, [tasks]);

  if (tasks.length === 0) {
    return null; // The empty state message is handled in page.tsx Phase 8, or we can just render nothing here.
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8 place-items-center">
      {sortedTasks.map((task, index) => {
        // Generate a pseudo-random rotation between -3 and 3 degrees based on the index or id
        // Using index to keep it somewhat stable during render
        const rotations = ["-rotate-2", "rotate-3", "-rotate-1", "rotate-2", "rotate-1", "-rotate-3"];
        const rotationClass = rotations[index % rotations.length];
        
        return (
          <div
            key={task.id}
            className={`w-full aspect-square bg-yellow-200 p-4 shadow-md rounded-br-3xl flex flex-col justify-between transform transition-transform hover:scale-105 ${rotationClass}`}
          >
            <p className="font-semibold text-stone-800 break-words line-clamp-4">
              {task.text}
            </p>
            
            <div className="flex flex-col mt-2 border-t border-yellow-300 pt-2 gap-2">
              <span className="text-xs text-stone-600 font-medium">
                {task.deadline 
                  ? new Date(task.deadline).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) 
                  : "No deadline"}
              </span>
              
              <button 
                onClick={() => onRemove(task.id)}
                className="self-end bg-stone-800 hover:bg-stone-900 text-stone-50 text-xs px-3 py-1.5 rounded-full font-bold transition-transform active:scale-90"
              >
                Done
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
