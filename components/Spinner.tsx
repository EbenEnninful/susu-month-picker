export default function Spinner() {
  return (
    <div className="bg-white p-6 rounded shadow text-center">
      <p className="mb-4 font-semibold text-gray-900">
        Picking your month...
      </p>

      <div className="text-3xl font-bold animate-bounce">
        🎲
      </div>
    </div>
  );
}
