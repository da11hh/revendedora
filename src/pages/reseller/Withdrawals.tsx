import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Wallet, ArrowDownToLine, Clock, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Withdrawal {
  id: string;
  reseller_id: string;
  company_id: string;
  amount: number;
  fee: number;
  net_amount: number;
  status: 'pending' | 'released' | 'paid';
  bank_account: any;
  payment_gateway_transaction_id?: string;
  rejected_reason?: string;
  requested_at: string;
  processed_at?: string;
  created_at: string;
}

const statusLabels = {
  pending: 'Pendente',
  released: 'Liberado',
  paid: 'Pago'
};

const statusIcons = {
  pending: Clock,
  released: Clock,
  paid: CheckCircle
};

export default function Withdrawals() {
  const { user } = useAuth();
  const [availableBalance, setAvailableBalance] = useState(0);
  const [amount, setAmount] = useState('');
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(false);
  const [resellerId, setResellerId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    try {
      const { data: reseller } = await supabase
        .from('resellers')
        .select('id, available_balance')
        .eq('user_id', user.id)
        .single();

      if (!reseller) return;

      setResellerId(reseller.id);
      setAvailableBalance(Number(reseller.available_balance) || 0);

      const { data: withdrawalData } = await supabase
        .from('withdrawals')
        .select('*')
        .eq('reseller_id', reseller.id)
        .order('created_at', { ascending: false });

      setWithdrawals(withdrawalData || []);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Erro ao carregar dados');
    }
  };

  const handleWithdrawal = async () => {
    if (!resellerId) {
      toast.error('Revendedor não encontrado');
      return;
    }

    const withdrawalAmount = parseFloat(amount);
    
    if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
      toast.error('Digite um valor válido');
      return;
    }

    if (withdrawalAmount < 50) {
      toast.error('O valor mínimo para saque é R$ 50,00');
      return;
    }

    if (withdrawalAmount > availableBalance) {
      toast.error('Saldo insuficiente');
      return;
    }

    setLoading(true);

    try {
      // Calcular taxa (exemplo: R$ 3 + 1%)
      const fee = 3 + (withdrawalAmount * 0.01);
      const netAmount = withdrawalAmount - fee;

      // Buscar conta bancária
      const { data: reseller } = await supabase
        .from('resellers')
        .select('bank_account, company_id')
        .eq('id', resellerId)
        .single();

      if (!reseller?.bank_account) {
        toast.error('Cadastre uma conta bancária primeiro');
        setLoading(false);
        return;
      }

      // Criar solicitação de saque
      const { error } = await supabase
        .from('withdrawals')
        .insert({
          reseller_id: resellerId,
          company_id: reseller.company_id,
          amount: withdrawalAmount,
          fee: fee,
          net_amount: netAmount,
          bank_account: reseller.bank_account,
          status: 'pending',
          requested_at: new Date().toISOString()
        });

      if (error) throw error;

      // Atualizar saldo disponível
      const { error: updateError } = await supabase
        .from('resellers')
        .update({ 
          available_balance: availableBalance - withdrawalAmount 
        })
        .eq('id', resellerId);

      if (updateError) throw updateError;

      toast.success('Solicitação de saque realizada com sucesso!');
      setAmount('');
      loadData();
    } catch (error) {
      console.error('Error requesting withdrawal:', error);
      toast.error('Erro ao solicitar saque');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Saques</h1>
        <p className="text-muted-foreground">Solicite saques do seu saldo disponível</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Saldo Disponível
            </CardTitle>
            <CardDescription>Valor disponível para saque</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary mb-6">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(availableBalance)}
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="amount">Valor do Saque</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0,00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="50"
                  step="0.01"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Valor mínimo: R$ 50,00
                </p>
              </div>

              {amount && parseFloat(amount) > 0 && (
                <div className="p-3 bg-muted rounded-lg space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Valor solicitado:</span>
                    <span className="font-medium">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(parseFloat(amount))}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxa:</span>
                    <span className="font-medium">
                      R$ {(3 + parseFloat(amount) * 0.01).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-1">
                    <span className="font-semibold">Você receberá:</span>
                    <span className="font-semibold text-primary">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
                        parseFloat(amount) - (3 + parseFloat(amount) * 0.01)
                      )}
                    </span>
                  </div>
                </div>
              )}

              <Button
                onClick={handleWithdrawal}
                disabled={loading || !amount || parseFloat(amount) < 50}
                className="w-full"
              >
                <ArrowDownToLine className="mr-2 h-4 w-4" />
                Solicitar Saque
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Histórico de Saques</CardTitle>
            <CardDescription>
              {withdrawals.length} saque{withdrawals.length !== 1 ? 's' : ''} realizado{withdrawals.length !== 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {withdrawals.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  Nenhum saque realizado ainda
                </p>
              ) : (
                withdrawals.map((withdrawal) => {
                  const StatusIcon = statusIcons[withdrawal.status];
                  return (
                    <div key={withdrawal.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <StatusIcon className={`h-5 w-5 ${
                          withdrawal.status === 'paid' ? 'text-green-600' :
                          'text-yellow-600'
                        }`} />
                        <div>
                          <p className="font-medium">
                            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(withdrawal.net_amount)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(withdrawal.requested_at), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                      <Badge variant={
                        withdrawal.status === 'paid' ? 'default' :
                        withdrawal.status === 'released' ? 'secondary' :
                        'secondary'
                      }>
                        {statusLabels[withdrawal.status]}
                      </Badge>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
