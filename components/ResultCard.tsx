export default function ResultCard({
  name,
  month,
}: {
  name: string;
  month: string;
}) {
  return (
    <div className="bg-green-100 p-6 rounded shadow text-center mb-6 max-w-sm">
      <h2 className="font-bold text-xl text-green-900">
        Congratulations 🎉
      </h2>

      <p className="mt-3 text-gray-900 font-medium">
        <strong>{name}</strong>,
      </p>

      <p className="mt-1 text-gray-900 font-medium">
        you will receive your susu at the end of
      </p>

      <p className="text-3xl font-extrabold text-green-800 mt-2">
        {month}
      </p>
    </div>
  );
}
