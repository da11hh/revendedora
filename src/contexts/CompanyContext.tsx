import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './AuthContext';
import type { Tables } from '@/integrations/supabase/types';

type Company = Tables<'companies'>;
type Reseller = Tables<'resellers'>;

interface CompanyContextType {
  company: Company | null;
  reseller: Reseller | null;
  loading: boolean;
  refetch: () => Promise<void>;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export function CompanyProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [company, setCompany] = useState<Company | null>(null);
  const [reseller, setReseller] = useState<Reseller | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchCompanyData = async () => {
    if (!user) {
      setCompany(null);
      setReseller(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // First, check if user is a reseller
      const { data: resellerData } = await supabase
        .from('resellers')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (resellerData) {
        setReseller(resellerData);
        
        // Get company data for the reseller
        const { data: companyData } = await supabase
          .from('companies')
          .select('*')
          .eq('id', resellerData.company_id)
          .single();
        
        setCompany(companyData);
      } else {
        // Check if user is company admin
        const { data: companyData } = await supabase
          .from('companies')
          .select('*')
          .eq('user_id', user.id)
          .single();

        setCompany(companyData);
        setReseller(null);
      }
    } catch (error) {
      console.error('Error fetching company data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyData();
  }, [user]);

  return (
    <CompanyContext.Provider value={{ company, reseller, loading, refetch: fetchCompanyData }}>
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompany() {
  const context = useContext(CompanyContext);
  if (context === undefined) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
}
