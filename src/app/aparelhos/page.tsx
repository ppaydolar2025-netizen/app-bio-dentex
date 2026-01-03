"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Play, 
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles
} from "lucide-react";

export default function AparelhosPage() {
  const router = useRouter();
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const aparelhosTipos = [
    {
      id: "fixos",
      nome: "Aparelhos Fixos",
      tipos: [
        {
          nome: "Metálicos",
          descricao: "Aparelhos tradicionais de metal, resistentes e eficazes",
          duracao: "18-24 meses",
          cuidados: [
            "Escove após cada refeição",
            "Use fio dental com passador",
            "Evite alimentos duros e pegajosos",
            "Visite o ortodontista mensalmente"
          ],
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          imagemUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop"
        },
        {
          nome: "Estéticos (Cerâmica/Safira)",
          descricao: "Aparelhos discretos com brackets transparentes ou da cor do dente",
          duracao: "18-24 meses",
          cuidados: [
            "Evite alimentos que mancham (café, vinho)",
            "Escove com cuidado para não quebrar",
            "Use escova de cerdas macias",
            "Mantenha higiene rigorosa"
          ],
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          imagemUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop"
        },
        {
          nome: "Autoligados",
          descricao: "Aparelhos modernos sem borrachinhas, mais confortáveis",
          duracao: "15-20 meses",
          cuidados: [
            "Limpeza mais fácil que aparelhos tradicionais",
            "Menos visitas ao ortodontista",
            "Escove normalmente 3x ao dia",
            "Use enxaguante bucal"
          ],
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          imagemUrl: "https://images.unsplash.com/photo-1609840114035-3c981960afdd?w=400&h=300&fit=crop"
        }
      ]
    },
    {
      id: "moveis",
      nome: "Aparelhos Móveis/Removíveis",
      tipos: [
        {
          nome: "Alinhadores Transparentes",
          descricao: "Placas invisíveis removíveis para alinhamento dental",
          duracao: "12-18 meses",
          cuidados: [
            "Use 22 horas por dia",
            "Remova apenas para comer e escovar",
            "Lave os alinhadores com água fria",
            "Troque conforme orientação (7-14 dias)",
            "Guarde sempre na caixinha"
          ],
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          imagemUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop"
        },
        {
          nome: "Aparelhos Ortopédicos",
          descricao: "Dispositivos para correção de crescimento ósseo",
          duracao: "6-12 meses",
          cuidados: [
            "Use conforme prescrição (dia/noite)",
            "Limpe diariamente com escova e sabão neutro",
            "Não force ao colocar ou remover",
            "Guarde em local limpo e seco"
          ],
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          imagemUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop"
        }
      ]
    },
    {
      id: "especiais",
      nome: "Aparelhos Especiais",
      tipos: [
        {
          nome: "Linguais",
          descricao: "Aparelhos fixos colados na parte interna dos dentes (invisíveis)",
          duracao: "18-24 meses",
          cuidados: [
            "Adaptação da fala leva 2-3 semanas",
            "Use escova interdental específica",
            "Cuidado redobrado com higiene",
            "Pode causar feridas na língua inicialmente"
          ],
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          imagemUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop"
        },
        {
          nome: "Extrabucais",
          descricao: "Aparelhos externos para correção de mordida e crescimento",
          duracao: "6-12 meses",
          cuidados: [
            "Use conforme orientação (geralmente à noite)",
            "Ajuste a tensão conforme instruído",
            "Limpe as partes metálicas regularmente",
            "Não durma de bruços"
          ],
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          imagemUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop"
        }
      ]
    }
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
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-xl">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Tipos de Aparelhos</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Conheça Cada Tipo de Aparelho
          </h2>
          <p className="text-lg text-gray-600">
            Vídeos educativos e orientações específicas para seu tratamento
          </p>
        </div>

        <Tabs defaultValue="fixos" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="fixos">Fixos</TabsTrigger>
            <TabsTrigger value="moveis">Móveis</TabsTrigger>
            <TabsTrigger value="especiais">Especiais</TabsTrigger>
          </TabsList>

          {aparelhosTipos.map((categoria) => (
            <TabsContent key={categoria.id} value={categoria.id} className="space-y-6">
              {categoria.tipos.map((tipo, index) => (
                <Card key={index} className="border-0 shadow-xl overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-cyan-500 to-blue-600" />
                  <CardHeader>
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Imagem */}
                      <div className="md:w-1/3">
                        <img
                          src={tipo.imagemUrl}
                          alt={tipo.nome}
                          className="w-full h-48 object-cover rounded-xl"
                        />
                        <Button
                          className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                          onClick={() => setSelectedVideo(tipo.videoUrl)}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Assistir Vídeo
                        </Button>
                      </div>

                      {/* Conteúdo */}
                      <div className="md:w-2/3">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <CardTitle className="text-2xl mb-2">{tipo.nome}</CardTitle>
                            <CardDescription className="text-base">
                              {tipo.descricao}
                            </CardDescription>
                          </div>
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {tipo.duracao}
                          </Badge>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                              Cuidados Essenciais
                            </h4>
                            <ul className="space-y-2">
                              {tipo.cuidados.map((cuidado, i) => (
                                <li key={i} className="flex items-start gap-2 text-gray-700">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                                  <span>{cuidado}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                            <div className="flex items-start gap-2">
                              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                              <div>
                                <p className="font-semibold text-amber-900 mb-1">
                                  Importante
                                </p>
                                <p className="text-sm text-amber-800">
                                  Siga rigorosamente as orientações do seu ortodontista. 
                                  Cada caso é único e pode ter necessidades específicas.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>

        {/* Modal de Vídeo */}
        {selectedVideo && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className="bg-white rounded-xl overflow-hidden max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video">
                <iframe
                  src={selectedVideo}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4 flex justify-end">
                <Button variant="outline" onClick={() => setSelectedVideo(null)}>
                  Fechar
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
