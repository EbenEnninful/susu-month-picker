"use client";

import { useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

const ADMIN_CODE = "SUSU2026";

export default function AdminReset({
  onReset,
}: {
  onReset: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function resetSystem() {
    if (code !== ADMIN_CODE) {
      setMessage("Wrong admin code");
      return;
    }

    if (
      !confirm(
        "This will reset the January–April susu cycle. Continue?"
      )
    )
      return;

    setLoading(true);

    try {
      const picksSnap = await getDocs(collection(db, "picks"));
      for (const d of picksSnap.docs) {
        await deleteDoc(doc(db, "picks", d.id));
      }

      const monthsSnap = await getDocs(collection(db, "months"));
      for (const d of monthsSnap.docs) {
        await updateDoc(doc(db, "months", d.id), {
          taken: false,
        });
      }

      onReset();
      setOpen(false);
      setCode("");
      setMessage("System reset successful 🎉");
    } catch {
      setMessage("Reset failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="text-center mt-4">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="text-xs text-gray-500 underline"
        >
          Admin Reset
        </button>
      ) : (
        <div className="bg-white border p-4 rounded shadow mt-2 max-w-sm mx-auto">
          <p className="font-bold text-gray-900 mb-2">
            Admin Reset
          </p>

          <input
            type="password"
            placeholder="Admin code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="border border-gray-400 p-2 w-full rounded mb-2"
          />

          <button
            onClick={resetSystem}
            disabled={loading}
            className="bg-red-600 text-white w-full py-2 rounded font-semibold"
          >
            {loading ? "Resetting..." : "Reset Cycle"}
          </button>

          {message && (
            <p className="text-sm mt-2 text-gray-700">
              {message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
