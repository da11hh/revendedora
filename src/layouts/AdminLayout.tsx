import { ReactNode } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { NotificationBell } from '@/components/NotificationBell';
import { useCompanyBranding } from '@/hooks/useCompanyBranding';
import { useCompany } from '@/contexts/CompanyContext';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { company } = useCompanyBranding();
  const { loading } = useCompany();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar 
          type="admin"
          companyName={company?.company_name}
          companyLogo={company?.logo_url}
        />
        <main className="flex-1">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <SidebarTrigger />
            <div className="flex items-center gap-4">
              <NotificationBell />
            </div>
          </div>
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
