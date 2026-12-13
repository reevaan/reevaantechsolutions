export default function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 pt-10" role="status" aria-label="Loading">
      <div className="mb-6 h-9 w-64 rounded-lg bg-slate-100" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="aspect-[3/4] rounded-2xl bg-slate-100" />
        ))}
      </div>
    </div>
  );
}
