import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingUp, Clock, Download, ArrowUpRight, Wallet } from 'lucide-react';
import { toast } from 'sonner';

export default function Financial() {
  const [withdrawAmount, setWithdrawAmount] = useState('');

  // Mock data - substituir com dados reais do Supabase
  const stats = {
    availableBalance: 1250.50,
    pendingBalance: 850.00,
    totalEarnings: 5600.75,
    thisMonthCommissions: 450.30
  };

  const transactions = [
    { id: '1', type: 'commission', description: 'Comissão - Pedido #ORD-123456', amount: 75.50, date: '2024-01-20', status: 'completed' },
    { id: '2', type: 'withdrawal', description: 'Saque para Banco do Brasil', amount: -300.00, date: '2024-01-18', status: 'completed' },
    { id: '3', type: 'commission', description: 'Comissão - Pedido #ORD-123457', amount: 125.80, date: '2024-01-15', status: 'completed' },
    { id: '4', type: 'bonus', description: 'Bônus por Meta Atingida', amount: 100.00, date: '2024-01-10', status: 'completed' },
  ];

  const scheduledReleases = [
    { id: '1', orderId: 'ORD-123458', amount: 250.00, releaseDate: '2024-02-20', status: 'pending' },
    { id: '2', orderId: 'ORD-123459', amount: 350.50, releaseDate: '2024-02-25', status: 'pending' },
    { id: '3', orderId: 'ORD-123460', amount: 249.50, releaseDate: '2024-03-01', status: 'pending' },
  ];

  const withdrawals = [
    { id: '1', amount: 300.00, fee: 6.00, netAmount: 294.00, status: 'completed', requestedAt: '2024-01-18', completedAt: '2024-01-20' },
    { id: '2', amount: 500.00, fee: 10.00, netAmount: 490.00, status: 'completed', requestedAt: '2024-01-05', completedAt: '2024-01-07' },
  ];

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Digite um valor válido');
      return;
    }
    if (amount > stats.availableBalance) {
      toast.error('Saldo insuficiente');
      return;
    }
    if (amount < 50) {
      toast.error('Valor mínimo para saque é R$ 50,00');
      return;
    }

    // Aqui fazer a chamada para o edge function process-withdrawal
    toast.success('Solicitação de saque enviada com sucesso!');
    setWithdrawAmount('');
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      completed: { label: 'Concluído', variant: 'default' },
      pending: { label: 'Pendente', variant: 'secondary' },
      processing: { label: 'Processando', variant: 'outline' },
      failed: { label: 'Falhou', variant: 'destructive' },
    };
    const config = variants[status] || variants.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Financeiro</h1>
        <p className="text-muted-foreground">Gerencie seus ganhos e saques</p>
      </div>

      {/* Cards de resumo */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saldo Disponível</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {stats.availableBalance.toFixed(2)}</div>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="mt-2 w-full">
                  <ArrowUpRight className="mr-2 h-4 w-4" />
                  Sacar
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Solicitar Saque</DialogTitle>
                  <DialogDescription>
                    Saldo disponível: R$ {stats.availableBalance.toFixed(2)}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Valor do Saque</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      min="50"
                      step="0.01"
                    />
                    <p className="text-xs text-muted-foreground">
                      Valor mínimo: R$ 50,00 | Taxa: 2% + R$ 3,00
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted p-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Valor solicitado:</span>
                      <span>R$ {parseFloat(withdrawAmount || '0').toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Taxa (2%):</span>
                      <span>R$ {(parseFloat(withdrawAmount || '0') * 0.02).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Taxa fixa:</span>
                      <span>R$ 3,00</span>
                    </div>
                    <div className="flex justify-between font-bold pt-2 border-t">
                      <span>Você receberá:</span>
                      <span>R$ {(parseFloat(withdrawAmount || '0') - (parseFloat(withdrawAmount || '0') * 0.02) - 3).toFixed(2)}</span>
                    </div>
                  </div>
                  <Button onClick={handleWithdraw} className="w-full">
                    Confirmar Saque
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saldo Pendente</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {stats.pendingBalance.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Aguardando liberação</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Ganhos</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {stats.totalEarnings.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Desde o início</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Comissões do Mês</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ {stats.thisMonthCommissions.toFixed(2)}</div>
            <p className="text-xs text-green-600 mt-1">+15% vs mês anterior</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de histórico */}
      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="transactions">Transações</TabsTrigger>
          <TabsTrigger value="scheduled">Liberações Agendadas</TabsTrigger>
          <TabsTrigger value="withdrawals">Histórico de Saques</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Histórico de Transações</CardTitle>
                  <CardDescription>Todas as suas movimentações financeiras</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Exportar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Descrição</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Valor</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.description}</TableCell>
                      <TableCell>{new Date(transaction.date).toLocaleDateString('pt-BR')}</TableCell>
                      <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      <TableCell className={`text-right font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.amount > 0 ? '+' : ''}R$ {Math.abs(transaction.amount).toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Liberações Agendadas</CardTitle>
              <CardDescription>Comissões que serão liberadas após o período de carência</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pedido</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Data de Liberação</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduledReleases.map((release) => (
                    <TableRow key={release.id}>
                      <TableCell className="font-medium">{release.orderId}</TableCell>
                      <TableCell className="font-bold text-green-600">R$ {release.amount.toFixed(2)}</TableCell>
                      <TableCell>{new Date(release.releaseDate).toLocaleDateString('pt-BR')}</TableCell>
                      <TableCell>{getStatusBadge(release.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdrawals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Histórico de Saques</CardTitle>
              <CardDescription>Todos os seus saques realizados</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data da Solicitação</TableHead>
                    <TableHead>Valor Bruto</TableHead>
                    <TableHead>Taxa</TableHead>
                    <TableHead>Valor Líquido</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Concluído em</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {withdrawals.map((withdrawal) => (
                    <TableRow key={withdrawal.id}>
                      <TableCell>{new Date(withdrawal.requestedAt).toLocaleDateString('pt-BR')}</TableCell>
                      <TableCell>R$ {withdrawal.amount.toFixed(2)}</TableCell>
                      <TableCell className="text-red-600">R$ {withdrawal.fee.toFixed(2)}</TableCell>
                      <TableCell className="font-bold">R$ {withdrawal.netAmount.toFixed(2)}</TableCell>
                      <TableCell>{getStatusBadge(withdrawal.status)}</TableCell>
                      <TableCell>{withdrawal.completedAt ? new Date(withdrawal.completedAt).toLocaleDateString('pt-BR') : '-'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
