"use client";

import { useEffect, useState } from "react";
import NameForm from "@/components/NameForm";
import MysteryBox from "@/components/MysteryBox";
import Spinner from "@/components/Spinner";
import ResultCard from "@/components/ResultCard";
import AdminReset from "@/components/AdminReset";
import PickedList from "@/components/PickedList";
import ExportCSV from "@/components/ExportCSV";
import { pickMonth } from "@/lib/pickMonth";

import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

type Pick = {
  name: string;
  month: string;
};

export default function Home() {
  const [step, setStep] = useState<"name" | "box" | "spinning" | "result">("name");
  const [name, setName] = useState("");
  const [month, setMonth] = useState<string | null>(null);
  const [picked, setPicked] = useState<Pick[]>([]);
  const [locked, setLocked] = useState(false);

  // 🔴 REAL-TIME FIRESTORE LISTENER
  useEffect(() => {
    const q = query(
      collection(db, "picks"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Pick[] = snapshot.docs.map((doc) => ({
        name: doc.data().name,
        month: doc.data().month,
      }));

      setPicked(data);
    });

    return () => unsubscribe();
  }, []);

  function handleNameSubmit(value: string): boolean {
    if (locked) return false;
    setName(value);
    setStep("box");
    return true;
  }

  async function handleSpin() {
    if (locked) return;

    setStep("spinning");

    try {
      const pickedMonth = await pickMonth(name);
      setMonth(pickedMonth);
      setStep("result");
      setLocked(true);
    } catch (error: any) {
      alert(error.message);
      setStep("name");
    }
  }

  // 🔓 UNLOCK AFTER ADMIN RESET
  function handleAdminReset() {
    setLocked(false);
    setName("");
    setMonth(null);
    setStep("name");
  }

  return (
    <main className="min-h-screen flex flex-col bg-gray-100">

      {/* 🔝 MAIN CONTENT */}
      <div className="flex-grow flex flex-col items-center justify-center px-4 pb-40">

        {!locked && step === "name" && (
          <NameForm onSubmit={handleNameSubmit} />
        )}

        {!locked && step === "box" && (
          <MysteryBox onClick={handleSpin} />
        )}

        {!locked && step === "spinning" && <Spinner />}

        {step === "result" && month && (
          <ResultCard name={name} month={month} />
        )}

        {/* 🔐 ADMIN TOOLS */}
        <div className="mt-4 text-center space-y-2">
          <AdminReset onReset={handleAdminReset} />
          <ExportCSV items={picked} />
        </div>

      </div>

      {/* 🔽 STICKY REAL-TIME PICKED LIST */}
      <div className="sticky bottom-0 z-10">
        <PickedList items={picked} />
      </div>

    </main>
  );
}
