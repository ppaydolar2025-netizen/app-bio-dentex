"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Eye,
  Lock,
  Smile
} from "lucide-react";
import Image from "next/image";

export default function TiposAparelhosPage() {
  const router = useRouter();

  const aparelhos = [
    {
      id: 1,
      nome: "Aparelho Fixo Metálico",
      descricao: "O mais tradicional e eficaz para diversos tipos de correção",
      icon: Shield,
      cor: "from-gray-400 to-gray-600",
      imagem: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop&q=80",
      caracteristicas: [
        "Mais resistente e durável",
        "Melhor custo-benefício",
        "Eficaz para casos complexos",
        "Manutenção mensal"
      ],
      tempo: "18-24 meses",
      preco: "R$ 2.500 - R$ 4.000"
    },
    {
      id: 2,
      nome: "Aparelho Estético (Cerâmica/Safira)",
      descricao: "Discreto e elegante, ideal para quem busca estética",
      icon: Sparkles,
      cor: "from-blue-200 to-blue-400",
      imagem: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop&q=80",
      caracteristicas: [
        "Praticamente invisível",
        "Não mancha com o tempo",
        "Confortável de usar",
        "Ideal para adultos"
      ],
      tempo: "18-30 meses",
      preco: "R$ 4.000 - R$ 7.000"
    },
    {
      id: 3,
      nome: "Aparelho Autoligado",
      descricao: "Tecnologia moderna com menos atrito e mais conforto",
      icon: Zap,
      cor: "from-purple-400 to-purple-600",
      imagem: "https://images.unsplash.com/photo-1609840114035-3c981960afb8?w=400&h=300&fit=crop&q=80",
      caracteristicas: [
        "Menos visitas ao dentista",
        "Tratamento mais rápido",
        "Menos desconforto",
        "Higiene facilitada"
      ],
      tempo: "12-24 meses",
      preco: "R$ 5.000 - R$ 8.000"
    },
    {
      id: 4,
      nome: "Alinhadores Transparentes (Invisalign)",
      descricao: "Removível e praticamente invisível",
      icon: Eye,
      cor: "from-cyan-300 to-cyan-500",
      imagem: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop&q=80",
      caracteristicas: [
        "100% removível",
        "Totalmente transparente",
        "Sem restrições alimentares",
        "Conforto máximo"
      ],
      tempo: "12-18 meses",
      preco: "R$ 8.000 - R$ 15.000"
    },
    {
      id: 5,
      nome: "Aparelho Lingual",
      descricao: "Fixado na parte interna dos dentes, totalmente invisível",
      icon: Lock,
      cor: "from-indigo-400 to-indigo-600",
      imagem: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&h=300&fit=crop&q=80",
      caracteristicas: [
        "Totalmente invisível",
        "Resultados precisos",
        "Ideal para profissionais",
        "Tecnologia avançada"
      ],
      tempo: "18-36 meses",
      preco: "R$ 10.000 - R$ 20.000"
    },
    {
      id: 6,
      nome: "Aparelho Móvel",
      descricao: "Removível, usado para manutenção ou casos simples",
      icon: Smile,
      cor: "from-green-400 to-green-600",
      imagem: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop&q=80",
      caracteristicas: [
        "Fácil de remover",
        "Manutenção simples",
        "Ideal para contenção",
        "Econômico"
      ],
      tempo: "6-12 meses",
      preco: "R$ 800 - R$ 2.000"
    }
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
              onClick={() => router.push("/login")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <Image 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=200&h=200&fit=crop&q=80" 
                alt="Bio Dentex" 
                width={40}
                height={40}
                className="rounded-lg"
              />
              <h1 className="text-xl font-bold">Tipos de Aparelhos</h1>
            </div>
            <Button
              size="sm"
              onClick={() => router.push("/rotina")}
              className="gap-2 bg-gradient-to-r from-cyan-500 to-blue-600"
            >
              Próximo
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Conheça os Tipos de Aparelhos Ortodônticos
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cada tipo de aparelho tem suas características únicas. Escolha o que melhor se adapta às suas necessidades e estilo de vida.
          </p>
        </div>

        {/* Grid de Aparelhos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {aparelhos.map((aparelho) => (
            <Card key={aparelho.id} className="border-0 shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:scale-105">
              <div className={`h-2 bg-gradient-to-r ${aparelho.cor}`} />
              
              {/* Imagem do Profissional com Aparelho */}
              <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                <Image 
                  src={aparelho.imagem}
                  alt={`Profissional com ${aparelho.nome}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge variant="secondary" className="text-xs bg-white/90 backdrop-blur-sm">
                    {aparelho.tempo}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className={`bg-gradient-to-br ${aparelho.cor} p-3 rounded-xl`}>
                    <aparelho.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl mb-2">{aparelho.nome}</CardTitle>
                <CardDescription className="text-sm">
                  {aparelho.descricao}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {aparelho.caracteristicas.map((carac, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <Sparkles className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{carac}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-600 mb-1">Investimento médio:</p>
                  <p className="text-lg font-bold text-gray-900">{aparelho.preco}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dicas Importantes */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-cyan-50">
          <CardHeader>
            <CardTitle className="text-2xl text-center">💡 Dicas Importantes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Consulte um Ortodontista
                </h3>
                <p className="text-sm text-gray-700">
                  Apenas um profissional qualificado pode indicar o melhor tipo de aparelho para o seu caso específico.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  Considere Seu Estilo de Vida
                </h3>
                <p className="text-sm text-gray-700">
                  Pense na sua rotina, profissão e preferências estéticas ao escolher o tipo de aparelho.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Tempo de Tratamento
                </h3>
                <p className="text-sm text-gray-700">
                  O tempo varia conforme a complexidade do caso e o tipo de aparelho escolhido.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-600" />
                  Custo-Benefício
                </h3>
                <p className="text-sm text-gray-700">
                  Avalie não apenas o preço, mas também durabilidade, conforto e resultados esperados.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navegação */}
        <div className="flex justify-center mt-12">
          <Button
            size="lg"
            onClick={() => router.push("/rotina")}
            className="gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-lg px-8 py-6 h-auto"
          >
            Próximo: Rotina Diária
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </main>
    </div>
  );
}
