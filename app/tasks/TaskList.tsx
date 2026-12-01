"use client";
import { useState } from "react";
import { TaskCard } from "../components";
import type { Task } from "../components";

export function TaskList({ tasks }: { tasks: Task[] }) {
  const [hideCompleted, setHideCompleted] = useState(false);

  const completedCount = tasks.filter((t) => t.status === "complete").length;
  const visible = hideCompleted ? tasks.filter((t) => t.status !== "complete") : tasks;

  return (
    <div className="space-y-3">
      {completedCount > 0 && (
        <div className="flex justify-end">
          <button
            onClick={() => setHideCompleted((h) => !h)}
            className="text-xs text-slate-500 hover:text-slate-800 border border-slate-200 rounded-full px-3 py-1 bg-white hover:bg-slate-50 transition-colors"
          >
            {hideCompleted
              ? `Show completed (${completedCount})`
              : `Hide completed (${completedCount})`}
          </button>
        </div>
      )}

      <div className="space-y-2">
        {visible.length === 0 && (
          <p className="text-slate-500 text-sm">
            No tasks here. Add one above or connect a calendar in Settings.
          </p>
        )}
        {visible.map((t) => (
          <TaskCard key={t.id} task={t} />
        ))}
      </div>
    </div>
  );
}
