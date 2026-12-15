// app/ui/_components/layout/MainLayout.tsx
import { DoubleHeaderNav } from "@/app/ui/_components/navigation/DoubleHeaderNav"; 

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DoubleHeaderNav />
      <main className="min-h-screen bg-gray-50">
        {children}
      </main>
      <footer className="bg-white py-10 border-t">
        <h1 className="text-2xl font-bold m-8">footer</h1>
      </footer>
    </>
  );
}
