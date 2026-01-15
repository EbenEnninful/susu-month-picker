import {
  collection,
  doc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

export async function pickMonth(name: string): Promise<string> {
  return await runTransaction(db, async (transaction) => {
    // block duplicate names
    const q = query(collection(db, "picks"), where("name", "==", name));
    const snap = await getDocs(q);

    if (!snap.empty) {
      throw new Error("This name has already picked a month");
    }

    // get free months
    const monthsSnap = await getDocs(collection(db, "months"));
    const freeMonths = monthsSnap.docs.filter(
      (d) => d.data().taken === false
    );

    if (freeMonths.length === 0) {
      throw new Error("All months are taken");
    }

    const random =
      freeMonths[Math.floor(Math.random() * freeMonths.length)];

    // lock month
    transaction.update(doc(db, "months", random.id), {
      taken: true,
    });

    // save pick
    transaction.set(doc(collection(db, "picks")), {
      name,
      month: random.id,
      createdAt: serverTimestamp(),
    });

    return random.id;
  });
}
