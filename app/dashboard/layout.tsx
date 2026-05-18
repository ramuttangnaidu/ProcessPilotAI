import { Sidebar } from '@/components/dashboard/Sidebar';
import { Toaster } from 'sonner';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex" style={{ background: 'var(--background-secondary)' }}>
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen overflow-y-auto">
        <div className="p-8 max-w-7xl mx-auto">{children}</div>
      </main>
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
