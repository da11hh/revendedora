import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useCompany } from '@/contexts/CompanyContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet, TrendingUp, Link as LinkIcon, Clock } from 'lucide-react';

export default function ResellerDashboard() {
  const { reseller, company, loading: companyLoading } = useCompany();
  const [stats, setStats] = useState({
    availableBalance: 0,
    pendingBalance: 0,
    totalSales: 0,
    activeLinks: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (reseller?.id) {
      loadStats();
    }
  }, [reseller]);

  const loadStats = async () => {
    if (!reseller?.id) return;

    try {
      const { data: links, count } = await supabase
        .from('payment_links')
        .select('id', { count: 'exact', head: true })
        .eq('reseller_id', reseller.id)
        .eq('status', 'active');

      setStats({
        availableBalance: Number(reseller.available_balance) || 0,
        pendingBalance: Number(reseller.pending_balance) || 0,
        totalSales: Number(reseller.total_sales) || 0,
        activeLinks: count || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Saldo Disponível',
      value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.availableBalance),
      description: 'Disponível para saque',
      icon: Wallet,
    },
    {
      title: 'Saldo Pendente',
      value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.pendingBalance),
      description: 'Aguardando liberação',
      icon: Clock,
    },
    {
      title: 'Total de Vendas',
      value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.totalSales),
      description: 'Vendas realizadas',
      icon: TrendingUp,
    },
    {
      title: 'Links Ativos',
      value: stats.activeLinks,
      description: 'Links de pagamento ativos',
      icon: LinkIcon,
    },
  ];

  if (loading || companyLoading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard do Revendedor</h1>
        <p className="text-muted-foreground">
          {company?.company_name && `${company.company_name} - `}
          Acompanhe suas vendas e comissões
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
