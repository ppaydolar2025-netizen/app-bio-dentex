"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  CreditCard,
  Lock,
  CheckCircle2,
  Sparkles,
  Shield,
  Gift
} from "lucide-react";

export default function PagamentoPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planoSelecionado = searchParams.get("plano") || "premium";

  const [formaPagamento, setFormaPagamento] = useState("cartao");
  const [processando, setProcessando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  // Dados dos planos
  const planosData: Record<string, { nome: string; preco: number; precoOriginal: number }> = {
    basico: { nome: "Básico", preco: 29.90, precoOriginal: 49.90 },
    premium: { nome: "Premium", preco: 49.90, precoOriginal: 99.90 },
    familia: { nome: "Família", preco: 79.90, precoOriginal: 149.90 }
  };

  const plano = planosData[planoSelecionado] || planosData.premium;
  const economia = plano.precoOriginal - plano.preco;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessando(true);

    // Simulação de processamento
    setTimeout(() => {
      setProcessando(false);
      setSucesso(true);
      
      // Redirecionar para dashboard após 3 segundos
      setTimeout(() => {
        router.push("/dashboard");
      }, 3000);
    }, 2000);
  };

  if (sucesso) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full border-0 shadow-2xl">
          <CardContent className="p-12 text-center">
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Pagamento Confirmado! 🎉
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Bem-vindo ao Bio Dentex {plano.nome}! Seu acesso foi liberado.
            </p>
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-xl mb-6">
              <p className="text-lg mb-2">Você economizou</p>
              <p className="text-4xl font-bold">R$ {economia.toFixed(2)}</p>
            </div>
            <p className="text-gray-600 mb-6">
              Redirecionando para o dashboard...
            </p>
            <div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full mx-auto" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/oferta")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-2 rounded-xl">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Finalizar Pagamento</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário de Pagamento */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Informações de Pagamento</CardTitle>
                <CardDescription>
                  Preencha os dados para concluir sua assinatura
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Forma de Pagamento */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Forma de Pagamento</Label>
                    <RadioGroup value={formaPagamento} onValueChange={setFormaPagamento}>
                      <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                        <RadioGroupItem value="cartao" id="cartao" />
                        <Label htmlFor="cartao" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-5 h-5" />
                            <span className="font-medium">Cartão de Crédito</span>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                        <RadioGroupItem value="pix" id="pix" />
                        <Label htmlFor="pix" className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5" />
                            <span className="font-medium">PIX (Desconto de 5%)</span>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Separator />

                  {formaPagamento === "cartao" ? (
                    <>
                      {/* Dados do Cartão */}
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="numero-cartao">Número do Cartão</Label>
                          <Input
                            id="numero-cartao"
                            placeholder="0000 0000 0000 0000"
                            required
                            className="h-12 text-lg"
                          />
                        </div>

                        <div>
                          <Label htmlFor="nome-cartao">Nome no Cartão</Label>
                          <Input
                            id="nome-cartao"
                            placeholder="Nome como está no cartão"
                            required
                            className="h-12"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="validade">Validade</Label>
                            <Input
                              id="validade"
                              placeholder="MM/AA"
                              required
                              className="h-12"
                            />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV</Label>
                            <Input
                              id="cvv"
                              placeholder="123"
                              required
                              maxLength={3}
                              className="h-12"
                            />
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Dados de Cobrança */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Dados de Cobrança</h3>
                        
                        <div>
                          <Label htmlFor="cpf">CPF</Label>
                          <Input
                            id="cpf"
                            placeholder="000.000.000-00"
                            required
                            className="h-12"
                          />
                        </div>

                        <div>
                          <Label htmlFor="cep">CEP</Label>
                          <Input
                            id="cep"
                            placeholder="00000-000"
                            required
                            className="h-12"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                      <div className="text-center space-y-4">
                        <Sparkles className="w-16 h-16 mx-auto text-purple-600" />
                        <h3 className="text-xl font-bold">Pagamento via PIX</h3>
                        <p className="text-gray-700">
                          Após clicar em "Finalizar", você receberá o QR Code para pagamento
                        </p>
                        <div className="bg-white p-4 rounded-lg">
                          <p className="text-sm text-gray-600 mb-2">Valor com desconto PIX:</p>
                          <p className="text-3xl font-bold text-green-600">
                            R$ {(plano.preco * 0.95).toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            Economia de R$ {(plano.preco * 0.05).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Botão de Pagamento */}
                  <Button
                    type="submit"
                    className="w-full h-14 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-lg"
                    disabled={processando}
                  >
                    {processando ? (
                      <>
                        <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
                        Processando...
                      </>
                    ) : (
                      <>
                        <Lock className="w-5 h-5 mr-2" />
                        Finalizar Pagamento Seguro
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-gray-500">
                    Seus dados estão protegidos com criptografia SSL de 256 bits
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-xl sticky top-24">
              <CardHeader>
                <CardTitle className="text-xl">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Plano Selecionado */}
                <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Plano Selecionado</p>
                  <p className="text-2xl font-bold text-gray-900">Bio Dentex {plano.nome}</p>
                </div>

                <Separator />

                {/* Valores */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valor original</span>
                    <span className="line-through text-gray-500">
                      R$ {plano.precoOriginal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Desconto especial</span>
                    <span>- R$ {economia.toFixed(2)}</span>
                  </div>
                  {formaPagamento === "pix" && (
                    <div className="flex justify-between text-purple-600 font-semibold">
                      <span>Desconto PIX (5%)</span>
                      <span>- R$ {(plano.preco * 0.05).toFixed(2)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-green-600">
                      R$ {formaPagamento === "pix" 
                        ? (plano.preco * 0.95).toFixed(2)
                        : plano.preco.toFixed(2)
                      }
                    </span>
                  </div>
                </div>

                <Separator />

                {/* Benefícios */}
                <div className="space-y-3">
                  <p className="font-semibold">Incluído no seu plano:</p>
                  <div className="space-y-2">
                    {[
                      "Acesso vitalício",
                      "Suporte 24/7",
                      "Atualizações gratuitas",
                      "Garantia de 30 dias"
                    ].map((beneficio, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{beneficio}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selo de Segurança */}
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <div className="flex items-center gap-3">
                    <Shield className="w-8 h-8 text-green-600" />
                    <div>
                      <p className="font-semibold text-sm text-green-900">
                        Pagamento 100% Seguro
                      </p>
                      <p className="text-xs text-green-700">
                        Criptografia SSL e proteção de dados
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bônus */}
                <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3 mb-2">
                    <Gift className="w-6 h-6 text-amber-600" />
                    <p className="font-semibold text-amber-900">Bônus Exclusivo</p>
                  </div>
                  <p className="text-sm text-amber-800">
                    E-book "Guia Completo de Higiene Bucal" grátis!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
