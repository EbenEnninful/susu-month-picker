"use client";

import { useState } from "react";

export default function NameForm({
  onSubmit,
}: {
  onSubmit: (name: string) => boolean;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    const ok = onSubmit(name.trim());
    if (!ok) {
      setError("This name has already picked");
    }
  }

  return (
    <div className="w-full max-w-sm bg-white p-6 rounded shadow text-center">
      <h1 className="font-bold text-lg text-gray-900 mb-1">
        January–April Susu Cycle
      </h1>

      <p className="text-sm text-gray-600 mb-4">
        Pick your susu month (January to April)
      </p>

      <input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setError("");
        }}
        placeholder="Enter your full name"
        className="border border-gray-400 text-gray-900 font-medium p-3 w-full rounded mb-2"
      />

      {error && (
        <p className="text-red-600 font-medium text-sm mb-2">
          {error}
        </p>
      )}

      <button
        onClick={handleSubmit}
        className="bg-black text-white font-semibold w-full py-3 rounded"
      >
        Continue
      </button>
    </div>
  );
}
