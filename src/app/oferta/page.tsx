"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Gift,
  Clock,
  CheckCircle2,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Shield,
  Zap,
  Home
} from "lucide-react";
import Image from "next/image";

export default function OfertaPage() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutos em segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const beneficios = [
    {
      icon: Shield,
      titulo: "Garantia de 30 dias",
      descricao: "Satisfação garantida ou seu dinheiro de volta"
    },
    {
      icon: Users,
      titulo: "+10.000 usuários",
      descricao: "Milhares de pessoas já transformaram seu sorriso"
    },
    {
      icon: Star,
      titulo: "Avaliação 4.9/5",
      descricao: "Nota máxima dos nossos usuários"
    },
    {
      icon: Zap,
      titulo: "Acesso imediato",
      descricao: "Comece agora mesmo após o pagamento"
    }
  ];

  const depoimentos = [
    {
      nome: "Maria Silva",
      texto: "Aprendi a cuidar do meu aparelho corretamente. Valeu cada centavo!",
      nota: 5
    },
    {
      nome: "João Santos",
      texto: "O conteúdo sobre emergências me salvou quando quebrei um dente.",
      nota: 5
    },
    {
      nome: "Ana Costa",
      texto: "Minha filha adora os vídeos! Agora ela escova os dentes sem reclamar.",
      nota: 5
    }
  ];

  const recursos = [
    "Acesso a todos os vídeos educativos",
    "8 áudios profissionais com especialistas",
    "Roteiro de rotina personalizado",
    "Guia de emergências completo",
    "Consultas online com especialistas",
    "Lembretes personalizados",
    "Suporte prioritário 24/7",
    "Certificado de conclusão",
    "Acesso vitalício",
    "Grupo VIP no WhatsApp",
    "Até 5 perfis familiares",
    "Conteúdo infantil exclusivo",
    "Acompanhamento personalizado",
    "Desconto em consultas presenciais",
    "Kit de higiene bucal grátis",
    "Garantia de 30 dias"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/emergencia")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-2 rounded-xl">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Oferta Especial</h1>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/")}
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              Início
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Timer de Urgência */}
        <Card className="mb-8 border-2 border-red-300 bg-gradient-to-r from-red-500 to-orange-500 text-white overflow-hidden">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clock className="w-6 h-6 animate-pulse" />
              <Badge variant="secondary" className="bg-white text-red-600 text-lg px-4 py-1">
                OFERTA LIMITADA
              </Badge>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Esta oferta expira em:
            </h2>
            <div className="text-6xl md:text-7xl font-bold mb-4 font-mono">
              {formatTime(timeLeft)}
            </div>
            <p className="text-xl opacity-90">
              Não perca esta oportunidade única!
            </p>
          </CardContent>
        </Card>

        {/* Título Principal */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transforme Seu Sorriso Hoje! 🦷✨
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Acesso completo ao Bio Dentex com desconto especial de lançamento.
            Aprenda a cuidar do seu aparelho ortodôntico como um profissional.
          </p>
        </div>

        {/* Plano Único */}
        <div className="max-w-2xl mx-auto mb-12">
          <Card className="border-0 shadow-2xl overflow-hidden ring-4 ring-green-500">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center py-3 font-bold text-lg">
              🔥 OFERTA EXCLUSIVA - PLANO COMPLETO
            </div>
            <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-500" />
            
            <CardHeader className="text-center pb-4 pt-8">
              <CardTitle className="text-3xl mb-4">Acesso Total Bio Dentex</CardTitle>
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-5xl font-bold text-gray-900">
                    R$ 20,00
                  </span>
                  <span className="text-lg text-gray-500">/único</span>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl text-gray-500 line-through">
                    R$ 60,00
                  </span>
                  <Badge variant="destructive" className="text-lg px-4 py-1">
                    -67% OFF
                  </Badge>
                </div>
                <p className="text-green-600 font-semibold text-lg">
                  💰 Economize R$ 40,00 agora!
                </p>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 px-8 pb-8">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl">
                <h3 className="font-bold text-xl mb-4 text-center">Tudo que você precisa incluído:</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {recursos.map((recurso, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{recurso}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                className="w-full h-14 font-bold text-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg"
                onClick={() => alert("Funcionalidade de pagamento será implementada em breve!")}
              >
                <Sparkles className="w-6 h-6 mr-2" />
                Garantir Minha Vaga Agora
              </Button>

              <div className="text-center text-sm text-gray-600 space-y-1">
                <p>✅ Pagamento único • Acesso vitalício</p>
                <p>✅ Garantia de 30 dias • Suporte prioritário</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Benefícios */}
        <Card className="mb-12 border-0 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl mb-2">Por que escolher o Bio Dentex?</CardTitle>
            <CardDescription className="text-lg">
              Benefícios exclusivos para você
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {beneficios.map((beneficio, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl"
                >
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <beneficio.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{beneficio.titulo}</h3>
                  <p className="text-sm text-gray-600">{beneficio.descricao}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Depoimentos */}
        <Card className="mb-12 border-0 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl mb-2">O que nossos usuários dizem</CardTitle>
            <CardDescription className="text-lg">
              Histórias reais de transformação
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {depoimentos.map((depoimento, index) => (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(depoimento.nota)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{depoimento.texto}"</p>
                  <p className="font-semibold text-gray-900">{depoimento.nome}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Final */}
        <Card className="border-0 shadow-2xl bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white overflow-hidden">
          <CardContent className="p-12 text-center">
            <Sparkles className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl font-bold mb-4">
              Pronto para transformar seu sorriso?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Junte-se a milhares de pessoas que já estão cuidando melhor da saúde bucal.
              Oferta válida apenas por tempo limitado!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-white text-green-600 hover:bg-gray-100 font-bold text-xl px-12 py-6 h-auto"
                onClick={() => alert("Funcionalidade de pagamento será implementada em breve!")}
              >
                <TrendingUp className="w-6 h-6 mr-2" />
                Começar Agora
              </Button>
              <div className="text-center sm:text-left">
                <p className="text-sm opacity-90">Tempo restante:</p>
                <p className="text-2xl font-bold font-mono">{formatTime(timeLeft)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
