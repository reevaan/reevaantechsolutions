export default function InfoPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl stagger space-y-4 px-4 pt-10">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      {children}
    </div>
  );
}
