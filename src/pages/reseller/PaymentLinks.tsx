import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Copy, Eye, Trash2, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function ResellerPaymentLinks() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPaymentLinks();
  }, [user]);

  const loadPaymentLinks = async () => {
    if (!user) return;

    try {
      const { data: reseller } = await supabase
        .from('resellers')
        .select('id')
        .eq('user_id', user.id)
        .single();

      if (!reseller) return;

      const { data, error } = await supabase
        .from('payment_links')
        .select('*')
        .eq('reseller_id', reseller.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLinks(data || []);
    } catch (error) {
      console.error('Error loading payment links:', error);
      toast.error('Erro ao carregar links de pagamento');
    } finally {
      setLoading(false);
    }
  };

  const copyLink = (linkToken: string) => {
    const url = `${window.location.origin}/pay/${linkToken}`;
    navigator.clipboard.writeText(url);
    toast.success('Link copiado para a área de transferência');
  };

  const deleteLink = async (linkId: string) => {
    if (!confirm('Tem certeza que deseja excluir este link?')) return;

    try {
      const { error } = await supabase
        .from('payment_links')
        .delete()
        .eq('id', linkId);

      if (error) throw error;
      toast.success('Link excluído com sucesso');
      loadPaymentLinks();
    } catch (error) {
      console.error('Error deleting link:', error);
      toast.error('Erro ao excluir link');
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      active: { variant: 'default', label: 'Ativo' },
      used: { variant: 'secondary', label: 'Usado' },
      expired: { variant: 'destructive', label: 'Expirado' },
    };
    const config = variants[status] || variants.active;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Links de Pagamento</h1>
          <p className="text-muted-foreground">Crie e compartilhe links de vendas</p>
        </div>
        <Button onClick={() => navigate('/dashboard/reseller/payment-links/new')}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Link
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total de Links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{links.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Links Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {links.filter(l => l.status === 'active').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Links Usados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {links.filter(l => l.status === 'used').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Seus Links de Pagamento</CardTitle>
          <CardDescription>Gerencie seus links de vendas</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Produtos</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Usos</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {links.map((link) => {
                const products = Array.isArray(link.products) ? link.products : [];
                return (
                  <TableRow key={link.id}>
                    <TableCell>
                      {new Date(link.created_at).toLocaleDateString('pt-BR')}
                    </TableCell>
                    <TableCell>{products.length} produto(s)</TableCell>
                    <TableCell>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
                        link.total_amount
                      )}
                    </TableCell>
                    <TableCell>
                      {link.current_uses || 0}/{link.max_uses || '∞'}
                    </TableCell>
                    <TableCell>{getStatusBadge(link.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => copyLink(link.link_token)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => window.open(`/pay/${link.link_token}`, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteLink(link.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {links.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Você ainda não criou nenhum link de pagamento</p>
              <Button onClick={() => navigate('/dashboard/reseller/payment-links/new')}>
                <Plus className="mr-2 h-4 w-4" />
                Criar Primeiro Link
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
