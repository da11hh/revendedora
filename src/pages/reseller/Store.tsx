import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Store as StoreIcon, Palette, Share2, Eye, Copy, ExternalLink, Instagram, Facebook, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

export default function Store() {
  const [storeUrl, setStoreUrl] = useState('minha-loja.upvendas.app');
  const [storeName, setStoreName] = useState('Minha Loja Incrível');
  const [storeDescription, setStoreDescription] = useState('Produtos de qualidade com os melhores preços!');
  const [primaryColor, setPrimaryColor] = useState('#000000');
  const [socialLinks, setSocialLinks] = useState({
    instagram: '@minhaloja',
    facebook: 'facebook.com/minhaloja',
    whatsapp: '5511999999999'
  });

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(`https://${storeUrl}`);
    toast.success('Link da loja copiado!');
  };

  const handleSave = () => {
    // Aqui salvar as configurações no Supabase
    toast.success('Configurações da loja atualizadas!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Minha Loja</h1>
          <p className="text-muted-foreground">Personalize sua loja virtual</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCopyUrl}>
            <Copy className="mr-2 h-4 w-4" />
            Copiar Link
          </Button>
          <Button variant="outline" asChild>
            <a href={`https://${storeUrl}`} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Visualizar Loja
            </a>
          </Button>
        </div>
      </div>

      {/* Preview da loja */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback>ML</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <CardTitle>{storeName}</CardTitle>
              <CardDescription>{storeDescription}</CardDescription>
              <div className="flex gap-2 mt-2">
                <Badge variant="secondary">
                  <StoreIcon className="mr-1 h-3 w-3" />
                  Loja Ativa
                </Badge>
                <Badge variant="outline">{storeUrl}</Badge>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">
            <StoreIcon className="mr-2 h-4 w-4" />
            Geral
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="mr-2 h-4 w-4" />
            Aparência
          </TabsTrigger>
          <TabsTrigger value="social">
            <Share2 className="mr-2 h-4 w-4" />
            Redes Sociais
          </TabsTrigger>
          <TabsTrigger value="preview">
            <Eye className="mr-2 h-4 w-4" />
            Visualização
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Informações Gerais</CardTitle>
              <CardDescription>Dados principais da sua loja virtual</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="storeName">Nome da Loja</Label>
                <Input
                  id="storeName"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="Minha Loja Incrível"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeUrl">URL da Loja</Label>
                <div className="flex gap-2">
                  <Input
                    id="storeUrl"
                    value={storeUrl}
                    onChange={(e) => setStoreUrl(e.target.value)}
                    placeholder="minha-loja"
                  />
                  <Button variant="outline" onClick={handleCopyUrl}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Sua loja estará disponível em: https://{storeUrl}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeDescription">Descrição da Loja</Label>
                <Textarea
                  id="storeDescription"
                  value={storeDescription}
                  onChange={(e) => setStoreDescription(e.target.value)}
                  placeholder="Descreva sua loja..."
                  rows={4}
                />
                <p className="text-xs text-muted-foreground">
                  Essa descrição aparecerá no topo da sua loja
                </p>
              </div>

              <div className="space-y-2">
                <Label>Logo da Loja</Label>
                <div className="flex items-center gap-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback>ML</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm">
                      Fazer Upload
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Tamanho recomendado: 400x400px
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Banner da Loja</Label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    Tamanho recomendado: 1200x400px
                  </p>
                  <Button variant="outline" size="sm">
                    Fazer Upload do Banner
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personalização Visual</CardTitle>
              <CardDescription>Customize as cores da sua loja</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="primaryColor">Cor Primária</Label>
                  <div className="flex gap-2">
                    <Input
                      id="primaryColor"
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-20 h-10"
                    />
                    <Input
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      placeholder="#000000"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Cor principal dos botões e destaques
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="secondaryColor">Cor Secundária</Label>
                  <div className="flex gap-2">
                    <Input
                      id="secondaryColor"
                      type="color"
                      value="#666666"
                      className="w-20 h-10"
                    />
                    <Input
                      value="#666666"
                      placeholder="#666666"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Cor secundária para elementos de apoio
                  </p>
                </div>
              </div>

              <div className="rounded-lg border p-4 space-y-2">
                <h4 className="font-medium">Preview das Cores</h4>
                <div className="flex gap-2">
                  <Button style={{ backgroundColor: primaryColor, color: 'white' }}>
                    Botão Primário
                  </Button>
                  <Button variant="outline">
                    Botão Secundário
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Redes Sociais</CardTitle>
              <CardDescription>Adicione links para suas redes sociais</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="instagram">
                  <Instagram className="inline-block mr-2 h-4 w-4" />
                  Instagram
                </Label>
                <Input
                  id="instagram"
                  value={socialLinks.instagram}
                  onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })}
                  placeholder="@minhaloja"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="facebook">
                  <Facebook className="inline-block mr-2 h-4 w-4" />
                  Facebook
                </Label>
                <Input
                  id="facebook"
                  value={socialLinks.facebook}
                  onChange={(e) => setSocialLinks({ ...socialLinks, facebook: e.target.value })}
                  placeholder="facebook.com/minhaloja"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp">
                  <Smartphone className="inline-block mr-2 h-4 w-4" />
                  WhatsApp
                </Label>
                <Input
                  id="whatsapp"
                  value={socialLinks.whatsapp}
                  onChange={(e) => setSocialLinks({ ...socialLinks, whatsapp: e.target.value })}
                  placeholder="5511999999999"
                />
                <p className="text-xs text-muted-foreground">
                  Código do país + DDD + número (sem espaços ou caracteres especiais)
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Visualização da Loja</CardTitle>
              <CardDescription>Veja como sua loja aparecerá para os clientes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-primary/80 h-32 relative">
                  {/* Banner placeholder */}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 -mt-16 mb-4">
                    <Avatar className="h-24 w-24 border-4 border-background">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback>ML</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-2xl font-bold">{storeName}</h3>
                      <p className="text-muted-foreground">{storeDescription}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-6">
                    {socialLinks.instagram && (
                      <Button variant="outline" size="sm">
                        <Instagram className="mr-2 h-4 w-4" />
                        Instagram
                      </Button>
                    )}
                    {socialLinks.facebook && (
                      <Button variant="outline" size="sm">
                        <Facebook className="mr-2 h-4 w-4" />
                        Facebook
                      </Button>
                    )}
                    {socialLinks.whatsapp && (
                      <Button variant="outline" size="sm">
                        <Smartphone className="mr-2 h-4 w-4" />
                        WhatsApp
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="border rounded-lg p-4">
                        <div className="aspect-square bg-muted rounded-md mb-2" />
                        <h4 className="font-medium">Produto {i}</h4>
                        <p className="text-sm text-muted-foreground">R$ 99,90</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Cancelar</Button>
        <Button onClick={handleSave}>Salvar Alterações</Button>
      </div>
    </div>
  );
}
