"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  AlertTriangle,
  Baby,
  Pill,
  Zap,
  Phone,
  Clock,
  CheckCircle2,
  XCircle
} from "lucide-react";

export default function EmergenciasPage() {
  const router = useRouter();

  const emergencias = [
    {
      id: "quebrado",
      titulo: "Dente Quebrado",
      icon: AlertTriangle,
      cor: "from-red-500 to-orange-500",
      urgencia: "ALTA",
      primeirosPassos: [
        "Enxágue a boca com água morna",
        "Guarde o pedaço quebrado em leite ou soro",
        "Aplique compressa fria no rosto (reduz inchaço)",
        "Tome analgésico se houver dor",
        "Ligue para o dentista IMEDIATAMENTE"
      ],
      oqueFazer: [
        "Mantenha a calma",
        "Não toque na raiz do dente",
        "Evite alimentos duros",
        "Proteja a área com cera ortodôntica se tiver aparelho"
      ],
      oquenaoFazer: [
        "Não deixe secar o pedaço quebrado",
        "Não tente colar o dente",
        "Não mastigue do lado afetado",
        "Não ignore - procure ajuda rápido"
      ],
      quando: "Procure atendimento nas primeiras 2 horas para melhor prognóstico"
    },
    {
      id: "leite",
      titulo: "Dente de Leite",
      icon: Baby,
      cor: "from-pink-500 to-rose-500",
      urgencia: "MÉDIA",
      primeirosPassos: [
        "Verifique se o dente está mole (normal entre 5-7 anos)",
        "Não force a remoção - deixe cair naturalmente",
        "Se sangrar, morda gaze limpa por 10 minutos",
        "Ofereça alimentos macios",
        "Mantenha higiene normal"
      ],
      oqueFazer: [
        "Explique para a criança que é normal",
        "Incentive a movimentar o dente com a língua",
        "Mantenha a área limpa",
        "Observe se o dente permanente está nascendo"
      ],
      oquenaoFazer: [
        "Não amarre linha no dente",
        "Não force a saída",
        "Não deixe a criança engolir o dente",
        "Não ignore infecção ou dor excessiva"
      ],
      quando: "Consulte o dentista se houver dor intensa, infecção ou demora na queda"
    },
    {
      id: "massinha",
      titulo: "Dente com Massinha (Restauração)",
      icon: Pill,
      cor: "from-blue-500 to-cyan-500",
      urgencia: "BAIXA-MÉDIA",
      primeirosPassos: [
        "Remova restos de comida da área",
        "Enxágue com água morna",
        "Evite mastigar do lado afetado",
        "Guarde o pedaço da massinha se soltou",
        "Agende consulta em 24-48h"
      ],
      oqueFazer: [
        "Mantenha a área limpa",
        "Use fio dental com cuidado",
        "Evite alimentos pegajosos",
        "Tome analgésico se houver sensibilidade"
      ],
      oquenaoFazer: [
        "Não tente colar a massinha de volta",
        "Não mastigue chicletes",
        "Não ignore - pode piorar",
        "Não use palitos na área"
      ],
      quando: "Agende consulta em até 48h para evitar cáries ou fraturas"
    },
    {
      id: "siso",
      titulo: "Dente do Siso (Terceiro Molar)",
      icon: Zap,
      cor: "from-purple-500 to-indigo-500",
      urgencia: "VARIÁVEL",
      primeirosPassos: [
        "Identifique os sintomas (dor, inchaço, dificuldade para abrir a boca)",
        "Faça bochechos com água morna e sal (3x ao dia)",
        "Aplique compressa fria no rosto (15 min)",
        "Tome analgésico/anti-inflamatório",
        "Mantenha higiene rigorosa"
      ],
      oqueFazer: [
        "Escove suavemente a área",
        "Use enxaguante antisséptico",
        "Alimente-se com comidas macias",
        "Descanse adequadamente",
        "Consulte dentista para avaliação"
      ],
      oquenaoFazer: [
        "Não ignore sinais de infecção (febre, pus)",
        "Não fume (atrasa cicatrização)",
        "Não use canudo (pode causar alveolite)",
        "Não faça exercícios intensos"
      ],
      quando: "Procure dentista se houver dor intensa, febre ou inchaço excessivo"
    }
  ];

  const contatosEmergencia = [
    { tipo: "Emergência 24h", numero: "0800-XXX-XXXX" },
    { tipo: "Pronto Socorro Odontológico", numero: "(11) XXXX-XXXX" },
    { tipo: "Seu Dentista", numero: "Adicione aqui" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-red-500 to-orange-500 p-2 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Emergências Dentárias</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Guia de Emergências
          </h2>
          <p className="text-lg text-gray-600">
            Saiba como agir em situações urgentes
          </p>
        </div>

        {/* Alerta de Emergência */}
        <Card className="mb-8 border-2 border-red-300 bg-red-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Phone className="w-8 h-8 text-red-600 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-red-900 mb-2">
                  Em caso de emergência grave
                </h3>
                <p className="text-red-800 mb-4">
                  Se houver sangramento intenso, dor insuportável, febre alta ou trauma facial grave,
                  procure atendimento médico imediatamente ou ligue para o SAMU (192).
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {contatosEmergencia.map((contato, i) => (
                    <div key={i} className="bg-white p-3 rounded-lg border border-red-200">
                      <p className="text-sm text-gray-600">{contato.tipo}</p>
                      <p className="font-bold text-red-700">{contato.numero}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards de Emergências */}
        <div className="space-y-6">
          {emergencias.map((emergencia) => (
            <Card key={emergencia.id} className="border-0 shadow-xl overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${emergencia.cor}`} />
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`bg-gradient-to-br ${emergencia.cor} p-3 rounded-xl`}>
                      <emergencia.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{emergencia.titulo}</CardTitle>
                      <CardDescription className="text-base mt-1">
                        Orientações completas para esta situação
                      </CardDescription>
                    </div>
                  </div>
                  <Badge
                    variant={emergencia.urgencia === "ALTA" ? "destructive" : "secondary"}
                    className="text-sm px-3 py-1"
                  >
                    {emergencia.urgencia}
                  </Badge>
                </div>

                {/* Quando Procurar Ajuda */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-2">
                    <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900 mb-1">Quando procurar ajuda</p>
                      <p className="text-sm text-amber-800">{emergencia.quando}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <Tabs defaultValue="passos" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-6">
                    <TabsTrigger value="passos">Primeiros Passos</TabsTrigger>
                    <TabsTrigger value="fazer">O que Fazer</TabsTrigger>
                    <TabsTrigger value="evitar">O que Evitar</TabsTrigger>
                  </TabsList>

                  <TabsContent value="passos" className="space-y-3">
                    {emergencia.primeirosPassos.map((passo, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200"
                      >
                        <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                          {i + 1}
                        </div>
                        <p className="text-gray-800">{passo}</p>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="fazer" className="space-y-3">
                    {emergencia.oqueFazer.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-800">{item}</p>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="evitar" className="space-y-3">
                    {emergencia.oquenaoFazer.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200"
                      >
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-800">{item}</p>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Final */}
        <Card className="mt-8 border-0 shadow-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-3">
              Dúvidas sobre emergências?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Nosso suporte está disponível 24/7 para orientações
            </p>
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
            >
              <Phone className="w-5 h-5 mr-2" />
              Falar com Especialista
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
