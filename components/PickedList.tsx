import { useEffect, useRef } from "react";

function maskName(fullName: string): string {
  const parts = fullName.trim().split(" ");
  if (parts.length === 1) return parts[0];

  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

export default function PickedList({
  items,
}: {
  items: { name: string; month: string }[];
}) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [items]);

  return (
    <div className="w-full bg-white border-t shadow-lg">
      <div className="max-w-md mx-auto px-4 py-3">
        <h3 className="font-bold text-gray-900 mb-2 text-center">
          January–April Picked Months
        </h3>

        {items.length === 0 ? (
          <p className="text-center text-gray-500 text-sm">
            No one has picked yet
          </p>
        ) : (
          <ul className="space-y-1 text-sm max-h-40 overflow-y-auto">
            {items.map((item, index) => (
              <li
                key={index}
                className="flex justify-between border-b py-1 text-gray-900 font-medium"
              >
                <span>{maskName(item.name)}</span>
                <span>{item.month}</span>
              </li>
            ))}
            <div ref={bottomRef} />
          </ul>
        )}
      </div>
    </div>
  );
}
