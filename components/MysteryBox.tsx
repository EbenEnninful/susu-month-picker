export default function MysteryBox({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <div className="flex flex-col items-center space-y-4">
      <p className="text-lg font-semibold text-gray-900">
        Click the treasury box to pick your month
      </p>

      <button
        onClick={onClick}
        className="
          w-40 h-40 bg-yellow-400 rounded-xl
          text-4xl font-bold
          shadow-[0_20px_30px_rgba(0,0,0,0.3)]
          transform transition-transform duration-300
          hover:rotateX-6 hover:-translate-y-2
          active:scale-95
        "
        style={{
          perspective: "1000px",
        }}
      >
        💰
      </button>
    </div>
  );
}
