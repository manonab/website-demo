export default function KPIGrid({ items }: { items: string[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((r, i) => (
        <div
          key={i}
          className="rounded-2xl border border-accent/20 bg-card p-5"
        >
          <p className="text-sm font-medium">{r}</p>
        </div>
      ))}
    </div>
  );
}
