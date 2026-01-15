"use client";

type Pick = {
  name: string;
  month: string;
};

export default function ExportCSV({ items }: { items: Pick[] }) {
  function exportToCSV() {
    if (items.length === 0) {
      alert("No data to export");
      return;
    }

    const header = ["Name", "Month"];
    const rows = items.map((item) => [item.name, item.month]);

    const csvContent =
      [header, ...rows]
        .map((row) => row.map((v) => `"${v}"`).join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "susu-picks.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <button
      onClick={exportToCSV}
      className="text-xs text-blue-600 underline mt-2"
    >
      Export Picks (CSV)
    </button>
  );
}
