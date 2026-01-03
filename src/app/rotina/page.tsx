"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  ArrowRight,
  Play,
  Pause,
  Volume2,
  CheckCircle2,
  Wind,
  Droplets,
  Sparkles,
  AlertCircle,
  Headphones
} from "lucide-react";
import Image from "next/image";

export default function RotinaPage() {
  const router = useRouter();
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const audiosOrientacoes = [
    {
      id: "audio-1",
      titulo: "Cuidados com Aparelhos Fixos Metálicos",
      duracao: "5:30",
      profissional: "Dr. Carlos Mendes - Ortodontista CRO 12345",
      descricao: "Orientações completas sobre higienização, alimentação e manutenção de aparelhos metálicos tradicionais",
      topicos: [
        "Técnicas corretas de escovação",
        "Uso de fio dental com passador",
        "Alimentos que devem ser evitados",
        "Como identificar problemas"
      ]
    },
    {
      id: "audio-2",
      titulo: "Aparelhos Estéticos (Cerâmica/Safira)",
      duracao: "4:45",
      profissional: "Dra. Ana Paula - Ortodontista CRO 67890",
      descricao: "Cuidados especiais para manter a estética e durabilidade dos aparelhos de cerâmica e safira",
      topicos: [
        "Prevenção de manchas",
        "Produtos de higiene recomendados",
        "Cuidados com alimentos pigmentados",
        "Manutenção da transparência"
      ]
    },
    {
      id: "audio-3",
      titulo: "Aparelhos Autoligados",
      duracao: "4:15",
      profissional: "Dr. Roberto Silva - Ortodontista CRO 11223",
      descricao: "Instruções específicas para aparelhos autoligados e suas particularidades de higiene",
      topicos: [
        "Diferenças na limpeza",
        "Vantagens do sistema autoligado",
        "Frequência de manutenção",
        "Cuidados com as clips"
      ]
    },
    {
      id: "audio-4",
      titulo: "Alinhadores Transparentes (Invisalign)",
      duracao: "6:00",
      profissional: "Dra. Juliana Costa - Ortodontista CRO 33445",
      descricao: "Guia completo para uso, higienização e armazenamento de alinhadores removíveis",
      topicos: [
        "Tempo de uso diário recomendado",
        "Limpeza dos alinhadores",
        "Higiene bucal antes de recolocar",
        "Armazenamento adequado"
      ]
    },
    {
      id: "audio-5",
      titulo: "Aparelhos Ortopédicos e Expansores",
      duracao: "5:15",
      profissional: "Dr. Fernando Lima - Ortodontista CRO 55667",
      descricao: "Orientações para aparelhos ortopédicos, expansores palatinos e dispositivos móveis",
      topicos: [
        "Ativação correta do expansor",
        "Limpeza de aparelhos removíveis",
        "Tempo de uso recomendado",
        "Sinais de alerta"
      ]
    },
    {
      id: "audio-6",
      titulo: "Aparelhos Linguais",
      duracao: "5:45",
      profissional: "Dra. Mariana Oliveira - Ortodontista CRO 77889",
      descricao: "Técnicas especiais de higienização para aparelhos fixos posicionados na parte interna dos dentes",
      topicos: [
        "Acesso e visualização",
        "Escovas especiais recomendadas",
        "Adaptação à fala",
        "Prevenção de feridas na língua"
      ]
    },
    {
      id: "audio-7",
      titulo: "Aparelhos Extrabucais",
      duracao: "4:30",
      profissional: "Dr. Paulo Santos - Ortodontista CRO 99001",
      descricao: "Instruções de uso, ajuste e manutenção de aparelhos extrabucais (AEB)",
      topicos: [
        "Tempo de uso diário",
        "Ajuste correto das alças",
        "Limpeza e higienização",
        "Cuidados durante o sono"
      ]
    },
    {
      id: "audio-8",
      titulo: "Prevenção de Mau Hálito com Aparelho",
      duracao: "3:50",
      profissional: "Dra. Beatriz Alves - Periodontista CRO 22334",
      descricao: "Dicas profissionais para manter o hálito fresco durante o tratamento ortodôntico",
      topicos: [
        "Higiene da língua",
        "Enxaguantes recomendados",
        "Hidratação adequada",
        "Alimentos que ajudam"
      ]
    }
  ];

  const handlePlayPause = (audioId: string) => {
    if (playingAudio === audioId) {
      setPlayingAudio(null);
    } else {
      setPlayingAudio(audioId);
    }
  };

  const prevencaoMauHalito = [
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
      titulo: "Evite Alimentos Fortes",
      descricao: "Reduza alho, cebola e alimentos muito condimentados",
      icon: AlertCircle
    },
    {
      titulo: "Troque a Escova",
      descricao: "Substitua a escova a cada 3 meses ou quando desgastada",
      icon: Sparkles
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
              onClick={() => router.push("/tipos-aparelhos")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <Headphones className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Rotina Diária</h1>
            </div>
            <Button
              size="sm"
              onClick={() => router.push("/emergencia")}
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Áudios de Profissionais
          </h2>
          <p className="text-lg text-gray-600">
            Ouça orientações detalhadas de ortodontistas especializados sobre cada tipo de aparelho
          </p>
        </div>

        {/* Áudios de Orientação */}
        <div className="space-y-6 mb-12">
          {audiosOrientacoes.map((audio) => (
            <Card key={audio.id} className="border-0 shadow-xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-purple-500 to-pink-500" />
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Player de Áudio */}
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <Button
                        size="lg"
                        variant="ghost"
                        className="w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                        onClick={() => handlePlayPause(audio.id)}
                      >
                        {playingAudio === audio.id ? (
                          <Pause className="w-10 h-10 text-white" />
                        ) : (
                          <Play className="w-10 h-10 text-white ml-1" />
                        )}
                      </Button>
                    </div>
                    <div className="text-center mt-3">
                      <Badge variant="secondary" className="gap-1">
                        <Volume2 className="w-3 h-3" />
                        {audio.duracao}
                      </Badge>
                    </div>
                  </div>

                  {/* Informações do Áudio */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {audio.titulo}
                    </h3>
                    <p className="text-sm text-purple-600 font-medium mb-3">
                      {audio.profissional}
                    </p>
                    <p className="text-gray-700 mb-4">
                      {audio.descricao}
                    </p>

                    {/* Tópicos Abordados */}
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-purple-600" />
                        Tópicos Abordados:
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {audio.topicos.map((topico, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>{topico}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Barra de Progresso (simulada) */}
                    {playingAudio === audio.id && (
                      <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full animate-pulse" style={{ width: "35%" }} />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Reproduzindo...</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Prevenção Mau Hálito */}
        <Card className="border-0 shadow-xl overflow-hidden mb-12">
          <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-600" />
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Prevenção de Mau Hálito</CardTitle>
                <CardDescription>Dicas extras para manter o hálito fresco</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prevencaoMauHalito.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200"
                >
                  <div className="bg-white p-2 rounded-lg">
                    <item.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{item.titulo}</h4>
                    <p className="text-sm text-gray-700">{item.descricao}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navegação */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={() => router.push("/emergencia")}
            className="gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-lg px-8 py-6 h-auto"
          >
            Próximo: Emergências
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </main>
    </div>
  );
}
