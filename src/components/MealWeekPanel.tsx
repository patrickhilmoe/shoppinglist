import { useState } from "react";
import type { MealWeek, Day } from "../hooks/useMealPlanner";
import { DAYS } from "../hooks/useMealPlanner";

interface Props {
  week: MealWeek;
  title: string;
  onDelete?: () => void;
  onUpdateMeal: (weekId: string, day: Day, value: string) => void;
}

export function MealWeekPanel({ week, title, onDelete, onUpdateMeal }: Props) {
  const [editing, setEditing] = useState<Day | null>(null);
  const [draft, setDraft] = useState("");

  const startEdit = (day: Day) => {
    setEditing(day);
    setDraft(week.meals[day] ?? "");
  };

  const commitEdit = (day: Day) => {
    onUpdateMeal(week.id, day, draft.trim());
    setEditing(null);
    setDraft("");
  };

  const handleKeyDown = (e: React.KeyboardEvent, day: Day) => {
    if (e.key === "Enter") commitEdit(day);
    if (e.key === "Escape") setEditing(null);
  };

  return (
    <div className="rounded-xl overflow-hidden shadow-sm">
      <div className="bg-orange-500 px-3 py-2 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white">{title}</h2>
        {onDelete && (
          <button
            onClick={onDelete}
            className="text-white hover:text-orange-200 text-lg leading-none font-bold transition-colors"
            aria-label="Delete this week"
          >
            ×
          </button>
        )}
      </div>
      <div className="bg-white p-3 space-y-1">
        {DAYS.map((day) => (
          <div key={day} className="flex items-center gap-2 min-h-[28px]">
            <span className="text-xs font-semibold text-gray-500 w-10 shrink-0">{day.slice(0, 3)}</span>
            {editing === day ? (
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={() => commitEdit(day)}
                onKeyDown={(e) => handleKeyDown(e, day)}
                className="flex-1 text-sm px-2 py-0.5 border border-orange-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            ) : (
              <button
                onClick={() => startEdit(day)}
                className="flex-1 text-left text-sm text-gray-700 px-2 py-0.5 rounded hover:bg-orange-50 transition-colors truncate"
              >
                {week.meals[day] || <span className="text-gray-300 italic">Add meal…</span>}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
