import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  setDoc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { ShoppingItem, Section } from "../types";

const ITEMS_COLLECTION = "items";
const METADATA_DOC = "metadata/listState";

export function useItems() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, ITEMS_COLLECTION),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newItems: ShoppingItem[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().name,
        section: doc.data().section,
        completed: doc.data().completed,
        createdAt: doc.data().createdAt?.toDate() ?? new Date(),
      }));
      setItems(newItems);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const updateAllCompletedAt = async (
    currentItems: ShoppingItem[],
    override?: { allCompleted: boolean }
  ) => {
    const allCompleted =
      override?.allCompleted ??
      (currentItems.length > 0 && currentItems.every((item) => item.completed));

    await setDoc(doc(db, METADATA_DOC), {
      allCompletedAt: allCompleted ? serverTimestamp() : null,
    });
  };

  const addItem = async (name: string, section: Section) => {
    await addDoc(collection(db, ITEMS_COLLECTION), {
      name,
      section,
      completed: false,
      createdAt: serverTimestamp(),
    });
    // New item added — list is no longer fully completed
    await setDoc(doc(db, METADATA_DOC), { allCompletedAt: null });
  };

  const toggleItem = async (id: string) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;

    const newCompleted = !item.completed;
    await updateDoc(doc(db, ITEMS_COLLECTION, id), {
      completed: newCompleted,
    });

    // Check if all items are now completed after this toggle
    const updatedItems = items.map((i) =>
      i.id === id ? { ...i, completed: newCompleted } : i
    );
    await updateAllCompletedAt(updatedItems);
  };

  const deleteItem = async (id: string) => {
    await deleteDoc(doc(db, ITEMS_COLLECTION, id));

    // Re-check completion state after deletion
    const remaining = items.filter((i) => i.id !== id);
    if (remaining.length === 0) {
      await setDoc(doc(db, METADATA_DOC), { allCompletedAt: null });
    } else {
      await updateAllCompletedAt(remaining);
    }
  };

  return { items, loading, addItem, toggleItem, deleteItem };
}
