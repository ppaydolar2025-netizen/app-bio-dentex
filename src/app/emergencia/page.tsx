"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  ArrowRight,
  AlertTriangle,
  Phone,
  Clock,
  Shield,
  Heart,
  Droplets,
  Wind,
  Sparkles,
  AlertCircle
} from "lucide-react";
import Image from "next/image";

export default function EmergenciaPage() {
  const router = useRouter();

  const emergencias = [
    {
      id: 1,
      titulo: "Aparelho Machucando",
      urgencia: "Média",
      icon: AlertTriangle,
      cor: "from-orange-400 to-orange-600",
      sintomas: [
        "Dor ou desconforto na bochecha",
        "Feridas ou aftas na boca",
        "Fio ou bracket solto"
      ],
      oqueFazer: [
        "Use cera ortodôntica na área que está machucando",
        "Enxágue com água morna e sal",
        "Evite alimentos duros ou pegajosos",
        "Agende consulta com seu ortodontista"
      ],
      naoFazer: [
        "Não tente cortar o fio sozinho",
        "Não use objetos pontiagudos",
        "Não ignore feridas que não cicatrizam"
      ]
    },
    {
      id: 2,
      titulo: "Sangramento na Gengiva",
      urgencia: "Média",
      icon: Droplets,
      cor: "from-red-400 to-red-600",
      sintomas: [
        "Sangramento ao escovar",
        "Gengivas inchadas ou vermelhas",
        "Sensibilidade aumentada"
      ],
      oqueFazer: [
        "Escove suavemente com escova macia",
        "Use fio dental com cuidado",
        "Enxágue com água morna e sal",
        "Consulte seu dentista se persistir"
      ],
      naoFazer: [
        "Não pare de escovar os dentes",
        "Não use força excessiva",
        "Não ignore sangramento constante"
      ]
    },
    {
      id: 3,
      titulo: "Dente Quebrado",
      urgencia: "Alta",
      icon: AlertCircle,
      cor: "from-red-500 to-red-700",
      sintomas: [
        "Dor intensa no dente",
        "Pedaço do dente quebrado",
        "Sensibilidade extrema"
      ],
      oqueFazer: [
        "Enxágue a boca com água morna",
        "Guarde o pedaço quebrado se possível",
        "Aplique compressa fria no rosto",
        "Procure dentista IMEDIATAMENTE"
      ],
      naoFazer: [
        "Não mastigue do lado afetado",
        "Não aplique aspirina no dente",
        "Não demore para buscar atendimento"
      ]
    },
    {
      id: 4,
      titulo: "Bracket Solto",
      urgencia: "Baixa",
      icon: Shield,
      cor: "from-yellow-400 to-yellow-600",
      sintomas: [
        "Bracket se movendo no fio",
        "Desconforto leve",
        "Sensação de algo solto"
      ],
      oqueFazer: [
        "Use cera ortodôntica para fixar temporariamente",
        "Evite alimentos duros",
        "Agende consulta com ortodontista",
        "Mantenha higiene normal"
      ],
      naoFazer: [
        "Não tente colar o bracket",
        "Não puxe ou force o bracket",
        "Não adie muito a consulta"
      ]
    }
  ];

  const cuidadosGengiva = [
    {
      titulo: "Higiene da Língua",
      descricao: "Limpe a língua diariamente com limpador ou escova",
      icon: Wind
    },
    {
      titulo: "Hidratação Constante",
      descricao: "Beba água regularmente para evitar boca seca",
      icon: Droplets
    },
    {
      titulo: "Escovação Adequada",
      descricao: "Use escovas de cerdas macias e técnicas corretas",
      icon: Sparkles
    },
    {
      titulo: "Enxaguante Bucal",
      descricao: "Use produtos recomendados para gengivas sensíveis",
      icon: Heart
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
              onClick={() => router.push("/rotina")}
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
              <h1 className="text-xl font-bold">Emergências</h1>
            </div>
            <Button
              size="sm"
              onClick={() => router.push("/oferta")}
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
        {/* Alerta de Emergência */}
        <Card className="mb-8 border-2 border-red-300 bg-gradient-to-r from-red-50 to-orange-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-red-500 p-3 rounded-full">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-xl text-red-900 mb-2">
                  🚨 Em caso de emergência grave
                </h3>
                <p className="text-red-800 mb-3">
                  Se você está com dor intensa, sangramento que não para, ou dente completamente quebrado, 
                  procure atendimento odontológico de emergência imediatamente!
                </p>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="destructive" className="gap-1">
                    <Clock className="w-3 h-3" />
                    Atendimento 24h: 0800-XXX-XXXX
                  </Badge>
                  <Badge variant="destructive" className="gap-1">
                    <Phone className="w-3 h-3" />
                    Seu Ortodontista: Sempre tenha o contato salvo
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Guia de Emergências Ortodônticas
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Saiba como agir em situações de emergência e quando procurar ajuda profissional
          </p>
        </div>

        {/* Grid de Emergências */}
        <div className="space-y-6 mb-12">
          {emergencias.map((emergencia) => (
            <Card key={emergencia.id} className="border-0 shadow-xl overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${emergencia.cor}`} />
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className={`w-24 h-24 bg-gradient-to-br ${emergencia.cor} rounded-2xl flex items-center justify-center`}>
                      <emergencia.icon className="w-12 h-12 text-white" />
                    </div>
                    <Badge 
                      variant={emergencia.urgencia === "Alta" ? "destructive" : emergencia.urgencia === "Média" ? "default" : "secondary"}
                      className="mt-3 w-full justify-center"
                    >
                      Urgência: {emergencia.urgencia}
                    </Badge>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {emergencia.titulo}
                      </h3>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Sintomas Comuns:</h4>
                      <ul className="space-y-1">
                        {emergencia.sintomas.map((sintoma, i) => (
                          <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                            {sintoma}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-green-50 rounded-xl p-4">
                        <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                          ✅ O que fazer:
                        </h4>
                        <ul className="space-y-1">
                          {emergencia.oqueFazer.map((acao, i) => (
                            <li key={i} className="text-sm text-gray-700">
                              • {acao}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-red-50 rounded-xl p-4">
                        <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                          ❌ O que NÃO fazer:
                        </h4>
                        <ul className="space-y-1">
                          {emergencia.naoFazer.map((acao, i) => (
                            <li key={i} className="text-sm text-gray-700">
                              • {acao}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cuidados com a Gengiva */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-50 mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Cuidados Especiais com a Gengiva</CardTitle>
            <CardDescription className="text-center text-lg">
              Previna problemas gengivais com estas práticas diárias
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cuidadosGengiva.map((cuidado, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-white rounded-xl shadow-md"
                >
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <cuidado.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-lg mb-2">{cuidado.titulo}</h4>
                  <p className="text-sm text-gray-600">{cuidado.descricao}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navegação */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={() => router.push("/oferta")}
            className="gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-lg px-8 py-6 h-auto"
          >
            Próximo: Oferta Especial
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </main>
    </div>
  );
}
