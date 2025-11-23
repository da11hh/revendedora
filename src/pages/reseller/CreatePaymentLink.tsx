import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CreatePaymentLink() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    expires_in: '7',
    max_uses: '1',
    discount_percentage: '',
    custom_message: '',
  });

  useEffect(() => {
    loadProducts();
  }, [user]);

  const loadProducts = async () => {
    if (!user) return;

    try {
      const { data: reseller } = await supabase
        .from('resellers')
        .select('company_id')
        .eq('user_id', user.id)
        .single();

      if (!reseller) return;

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('company_id', reseller.company_id)
        .eq('is_active', true);

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Erro ao carregar produtos');
    }
  };

  const toggleProduct = (product: any) => {
    const exists = selectedProducts.find(p => p.id === product.id);
    if (exists) {
      setSelectedProducts(selectedProducts.filter(p => p.id !== product.id));
    } else {
      setSelectedProducts([...selectedProducts, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setSelectedProducts(
      selectedProducts.map(p =>
        p.id === productId ? { ...p, quantity: Math.max(1, quantity) } : p
      )
    );
  };

  const calculateTotal = () => {
    const subtotal = selectedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const discount = formData.discount_percentage 
      ? (subtotal * parseFloat(formData.discount_percentage)) / 100 
      : 0;
    return subtotal - discount;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedProducts.length === 0) {
      toast.error('Selecione pelo menos um produto');
      return;
    }

    setLoading(true);

    try {
      const { data: reseller } = await supabase
        .from('resellers')
        .select('id, company_id')
        .eq('user_id', user.id)
        .single();

      if (!reseller) throw new Error('Revendedor não encontrado');

      const expiresAt = formData.expires_in !== 'never'
        ? new Date(Date.now() + parseInt(formData.expires_in) * 24 * 60 * 60 * 1000).toISOString()
        : null;

      const productsData = selectedProducts.map(p => ({
        product_id: p.id,
        name: p.name,
        sku: p.sku,
        quantity: p.quantity,
        unit_price: p.price,
        total: p.price * p.quantity,
      }));

      const { data, error } = await supabase
        .from('payment_links')
        .insert({
          company_id: reseller.company_id,
          reseller_id: reseller.id,
          link_token: crypto.randomUUID().substring(0, 12).toUpperCase(),
          products: productsData,
          total_amount: calculateTotal(),
          expires_at: expiresAt,
          max_uses: formData.max_uses === 'unlimited' ? null : parseInt(formData.max_uses),
          discount_percentage: formData.discount_percentage 
            ? parseFloat(formData.discount_percentage) 
            : null,
          custom_message: formData.custom_message || null,
          status: 'active',
        })
        .select()
        .single();

      if (error) throw error;

      toast.success('Link de pagamento criado com sucesso!');
      navigate('/dashboard/reseller/payment-links');
    } catch (error: any) {
      console.error('Error creating payment link:', error);
      toast.error(error.message || 'Erro ao criar link de pagamento');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/dashboard/reseller/payment-links')}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Novo Link de Pagamento</h1>
          <p className="text-muted-foreground">
            Crie um link personalizado para compartilhar com seus clientes
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Selecione os Produtos</CardTitle>
            <CardDescription>Escolha os produtos que farão parte deste link</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {products.map((product) => {
                const isSelected = selectedProducts.some(p => p.id === product.id);
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
                    onClick={() => toggleProduct(product)}
                  >
                    <div className="flex items-center gap-4">
                      <Checkbox checked={isSelected} />
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {selectedProducts.length > 0 && (
              <div className="mt-6 space-y-4">
                <h3 className="font-semibold">Produtos Selecionados ({selectedProducts.length})</h3>
                {selectedProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={product.quantity}
                        onChange={(e) => updateQuantity(product.id, parseInt(e.target.value) || 1)}
                        className="w-20"
                        onClick={(e) => e.stopPropagation()}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleProduct(product);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Configurações do Link</CardTitle>
            <CardDescription>Personalize as opções do link de pagamento</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="expires_in">Validade</Label>
                <Select
                  value={formData.expires_in}
                  onValueChange={(value) => setFormData({ ...formData, expires_in: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 dia</SelectItem>
                    <SelectItem value="3">3 dias</SelectItem>
                    <SelectItem value="7">7 dias</SelectItem>
                    <SelectItem value="15">15 dias</SelectItem>
                    <SelectItem value="30">30 dias</SelectItem>
                    <SelectItem value="never">Sem validade</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="max_uses">Limite de Uso</Label>
                <Select
                  value={formData.max_uses}
                  onValueChange={(value) => setFormData({ ...formData, max_uses: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Uso único</SelectItem>
                    <SelectItem value="5">5 usos</SelectItem>
                    <SelectItem value="10">10 usos</SelectItem>
                    <SelectItem value="unlimited">Ilimitado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="discount_percentage">Desconto (%)</Label>
              <Input
                id="discount_percentage"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={formData.discount_percentage}
                onChange={(e) => setFormData({ ...formData, discount_percentage: e.target.value })}
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="custom_message">Mensagem Personalizada</Label>
              <Textarea
                id="custom_message"
                value={formData.custom_message}
                onChange={(e) => setFormData({ ...formData, custom_message: e.target.value })}
                placeholder="Adicione uma mensagem para o cliente..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {selectedProducts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Resumo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
                    selectedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0)
                  )}
                </span>
              </div>
              {formData.discount_percentage && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Desconto ({formData.discount_percentage}%)</span>
                  <span>
                    -
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
                      (selectedProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0) * 
                        parseFloat(formData.discount_percentage)) / 100
                    )}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(calculateTotal())}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/dashboard/reseller/payment-links')}
          >
            Cancelar
          </Button>
          <Button type="submit" disabled={loading || selectedProducts.length === 0}>
            {loading ? 'Criando...' : 'Criar Link de Pagamento'}
          </Button>
        </div>
      </form>
    </div>
  );
}
