import { useEffect, useState } from "react";
import {
  doc,
  getDoc,
  getDocs,
  collection,
  writeBatch,
  setDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";

const METADATA_DOC = "metadata/listState";
const ITEMS_COLLECTION = "items";
// const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
const TWENTY_FOUR_HOURS_MS = 1 * 60 * 60 * 1000;

export function useAutoClear() {
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    const checkAndClear = async () => {
      const metaSnap = await getDoc(doc(db, METADATA_DOC));
      if (!metaSnap.exists()) return;

      const data = metaSnap.data();
      const allCompletedAt = data?.allCompletedAt?.toDate();
      if (!allCompletedAt) return;

      const elapsed = Date.now() - allCompletedAt.getTime();
      if (elapsed < TWENTY_FOUR_HOURS_MS) return;

      // 24 hours have passed since all items were checked off — delete them all
      const itemsSnap = await getDocs(collection(db, ITEMS_COLLECTION));
      if (itemsSnap.empty) return;

      const batch = writeBatch(db);
      itemsSnap.docs.forEach((itemDoc) => {
        batch.delete(itemDoc.ref);
      });
      batch.commit();

      // Reset the metadata
      await setDoc(doc(db, METADATA_DOC), { allCompletedAt: null });
      setCleared(true);
    };

    checkAndClear();
  }, []);

  return { cleared };
}
