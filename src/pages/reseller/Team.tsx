import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, Award, Link as LinkIcon } from 'lucide-react';
import { ResellerCard } from '@/components/Cards';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface TeamMember {
  id: string;
  full_name: string;
  email: string;
  level: number;
  total_sales: number;
  commission_percentage: number;
  created_at: string;
  is_active: boolean;
  store_slug?: string;
}

export default function Team() {
  const { user } = useAuth();
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [referralLink, setReferralLink] = useState('');
  const [resellerId, setResellerId] = useState<string | null>(null);

  useEffect(() => {
    loadTeam();
  }, [user]);

  const loadTeam = async () => {
    if (!user) return;

    try {
      setLoading(true);

      // Buscar revendedor atual
      const { data: reseller } = await supabase
        .from('resellers')
        .select('id, store_slug')
        .eq('user_id', user.id)
        .single();

      if (!reseller) return;

      setResellerId(reseller.id);
      setReferralLink(`${window.location.origin}/cadastro?ref=${reseller.store_slug}`);

      // Buscar equipe direta (indicados)
      const { data: team, error } = await supabase
        .from('resellers')
        .select('*')
        .eq('sponsor_id', reseller.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTeamMembers(team || []);
    } catch (error) {
      console.error('Error loading team:', error);
      toast.error('Erro ao carregar equipe');
    } finally {
      setLoading(false);
    }
  };

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success('Link copiado para a área de transferência!');
  };

  const totalTeamSales = teamMembers.reduce((sum, member) => sum + (member.total_sales || 0), 0);
  const activeMembers = teamMembers.filter(m => m.is_active).length;

  if (loading) {
    return <div className="flex items-center justify-center h-64">Carregando...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Minha Equipe</h1>
        <p className="text-muted-foreground">Gerencie sua rede de indicados</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Indicados</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teamMembers.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeMembers} ativo{activeMembers !== 1 ? 's' : ''}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas da Equipe</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalTeamSales)}
            </div>
            <p className="text-xs text-muted-foreground">Total acumulado</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nível Máximo</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {teamMembers.length > 0 ? Math.max(...teamMembers.map(m => m.level)) : '-'}
            </div>
            <p className="text-xs text-muted-foreground">Na hierarquia</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LinkIcon className="h-5 w-5" />
            Link de Indicação
          </CardTitle>
          <CardDescription>
            Compartilhe este link para indicar novos revendedores
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-1 px-3 py-2 border rounded-md bg-muted"
            />
            <Button onClick={copyReferralLink}>
              Copiar Link
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seus Indicados Diretos</CardTitle>
          <CardDescription>
            {teamMembers.length} revendedor{teamMembers.length !== 1 ? 'es' : ''} na sua equipe direta
          </CardDescription>
        </CardHeader>
        <CardContent>
          {teamMembers.length === 0 ? (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Você ainda não possui indicados diretos
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Compartilhe seu link de indicação para começar a construir sua equipe!
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {teamMembers.map((member) => (
                <Card key={member.id} className="p-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold">{member.full_name}</h3>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span>Nível: {member.level}</span>
                      <span className={member.is_active ? 'text-green-600' : 'text-muted-foreground'}>
                        {member.is_active ? 'Ativo' : 'Inativo'}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Vendas: </span>
                      <span className="font-medium">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(member.total_sales || 0)}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
