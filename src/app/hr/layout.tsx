// src/app/hr/layout.tsx

export default function HrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col">
      <main className="flex-1 overflow-y-auto p-8 bg-[#e1eefd]">
        {children}
      </main>
    </div>
  );
}