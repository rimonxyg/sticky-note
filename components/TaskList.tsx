import { Task } from "@/hooks/useTasks";
import { useMemo, useState, useEffect } from "react";

interface TaskListProps {
  tasks: Task[];
  onRemove: (id: string) => void;
}

function getUrgencyProps(deadline: string | null, now: Date) {
  if (!deadline) return { bg: "bg-yellow-200", label: null };
  
  const due = new Date(deadline);
  const diffMs = due.getTime() - now.getTime();
  
  if (diffMs < 0) {
    return { bg: "bg-red-200 ring-2 ring-red-400", label: "Overdue" };
  }
  
  const diffHours = diffMs / (1000 * 60 * 60);
  if (diffHours <= 48) {
    return { bg: "bg-orange-200", label: "Due Soon" };
  }
  
  return { bg: "bg-yellow-200", label: null };
}

export default function TaskList({ tasks, onRemove }: TaskListProps) {
  // Use state for 'now' to prevent hydration mismatch and update periodically
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  // Sort tasks: soonest deadline first, no deadline at the bottom.
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (!a.deadline && !b.deadline) return 0;
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  }, [tasks]);

  if (tasks.length === 0 || !now) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8 place-items-center pb-10">
      {sortedTasks.map((task, index) => {
        const rotations = ["-rotate-2", "rotate-3", "-rotate-1", "rotate-2", "rotate-1", "-rotate-3"];
        const rotationClass = rotations[index % rotations.length];
        
        const urgency = getUrgencyProps(task.deadline, now);
        
        return (
          <div
            key={task.id}
            className={`relative w-full aspect-square ${urgency.bg} p-4 shadow-md rounded-br-3xl flex flex-col justify-between transform transition-transform hover:scale-105 ${rotationClass}`}
          >
            {urgency.label && (
              <span className={`absolute -top-2 -right-2 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm text-white ${urgency.label === 'Overdue' ? 'bg-red-500' : 'bg-orange-500'}`}>
                {urgency.label}
              </span>
            )}
            
            <p className="font-semibold text-stone-800 break-words line-clamp-4">
              {task.text}
            </p>
            
            <div className="flex flex-col mt-2 border-t border-black/10 pt-2 gap-2">
              <span className="text-xs text-stone-700 font-medium">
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
