'use client';

import Navbar from '@/components/layout/Navbar';
import ScrollProgress from '@/components/ui/ScrollProgress';

export function LayoutComponents({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
    </>
  );
}
