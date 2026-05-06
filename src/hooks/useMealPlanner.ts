import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "../lib/firebase";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
export type Day = typeof DAYS[number];
export { DAYS };

export interface MealWeek {
  id: string;
  order: number;
  meals: Partial<Record<Day, string>>;
}

const MEAL_WEEKS_COLLECTION = "mealWeeks";

export function useMealPlanner() {
  const [weeks, setWeeks] = useState<MealWeek[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, MEAL_WEEKS_COLLECTION), orderBy("order", "asc"));
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const loaded: MealWeek[] = snapshot.docs.map((d) => ({
        id: d.id,
        order: d.data().order,
        meals: d.data().meals ?? {},
      }));

      // Ensure we always have exactly 2 weeks
      if (loaded.length === 0) {
        await addDoc(collection(db, MEAL_WEEKS_COLLECTION), { order: 0, meals: {}, createdAt: serverTimestamp() });
        await addDoc(collection(db, MEAL_WEEKS_COLLECTION), { order: 1, meals: {}, createdAt: serverTimestamp() });
      } else if (loaded.length === 1) {
        await addDoc(collection(db, MEAL_WEEKS_COLLECTION), { order: 1, meals: {}, createdAt: serverTimestamp() });
      } else {
        setWeeks(loaded.slice(0, 2));
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  const deleteCurrentWeek = async () => {
    const current = weeks.find((w) => w.order === 0);
    const next = weeks.find((w) => w.order === 1);
    if (!current || !next) return;

    const batch = writeBatch(db);
    batch.delete(doc(db, MEAL_WEEKS_COLLECTION, current.id));
    batch.update(doc(db, MEAL_WEEKS_COLLECTION, next.id), { order: 0 });
    const newNextRef = doc(collection(db, MEAL_WEEKS_COLLECTION));
    batch.set(newNextRef, { order: 1, meals: {}, createdAt: serverTimestamp() });
    await batch.commit();
  };

  const updateMeal = async (weekId: string, day: Day, value: string) => {
    await updateDoc(doc(db, MEAL_WEEKS_COLLECTION, weekId), {
      [`meals.${day}`]: value,
    });
  };

  return { weeks, loading, deleteCurrentWeek, updateMeal };
}
