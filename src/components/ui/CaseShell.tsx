export default function CaseShell({
  toc,
  children,
}: {
  toc: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24">{toc}</div>
        </aside>
        <main className="lg:col-span-9">{children}</main>
      </div>
    </div>
  );
}
