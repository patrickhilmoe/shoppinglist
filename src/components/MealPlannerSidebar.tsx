import { useState } from "react";
import { useMealPlanner } from "../hooks/useMealPlanner";
import { MealWeekPanel } from "./MealWeekPanel";
import type { Day } from "../hooks/useMealPlanner";

export function MealPlannerSidebar() {
  const [open, setOpen] = useState(false);
  const { weeks, loading, deleteCurrentWeek, updateMeal } = useMealPlanner();

  const current = weeks.find((w) => w.order === 0);
  const next = weeks.find((w) => w.order === 1);

  const handleUpdate = (weekId: string, day: Day, value: string) => {
    updateMeal(weekId, day, value);
  };

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Panel + tab */}
      <div
        className={`fixed top-0 right-0 h-full z-30 flex items-start transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Tab sticking out to the left */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="absolute -left-8 top-24 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold tracking-widest py-3 px-1.5 rounded-l-lg shadow-md transition-colors writing-mode-vertical"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          aria-label="Toggle meal planner"
        >
          Meal Plan
        </button>

        {/* Sidebar panel */}
        <div className="h-full w-60 bg-gray-100 shadow-2xl overflow-y-auto p-4 space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Meal Plan</h2>
          {loading ? (
            <div className="text-center py-12 text-gray-400">Loading…</div>
          ) : (
            <>
              {current && (
                <MealWeekPanel
                  week={current}
                  title="This Week's Meals"
                  onDelete={deleteCurrentWeek}
                  onUpdateMeal={handleUpdate}
                />
              )}
              {next && (
                <MealWeekPanel
                  week={next}
                  title="Next Week's Meals"
                  onUpdateMeal={handleUpdate}
                />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
