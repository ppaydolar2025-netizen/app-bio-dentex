"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Heart, Sparkles, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Seção Esquerda - Hero */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 lg:p-16 bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 text-white">
        <div className="max-w-xl space-y-8">
          {/* Logo e Título */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                <Image 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=200&h=200&fit=crop&q=80" 
                  alt="Sorriso com aparelho ortodôntico" 
                  width={80}
                  height={80}
                  className="rounded-xl object-cover"
                />
              </div>
              <h1 className="text-5xl font-bold">Bio Dentex</h1>
            </div>
            <p className="text-xl text-cyan-50">
              Seu guia completo para cuidados ortodônticos
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <Shield className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Cuidados Personalizados</h3>
                <p className="text-cyan-50 text-sm">
                  Rotinas específicas para cada tipo de aparelho ortodôntico
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <Heart className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Vídeos Educativos</h3>
                <p className="text-cyan-50 text-sm">
                  Aprenda técnicas corretas de higiene e manutenção
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
              <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Emergências Dentárias</h3>
                <p className="text-cyan-50 text-sm">
                  Orientações para dentes quebrados, sangramento e mais
                </p>
              </div>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="text-center">
              <div className="text-3xl font-bold">10k+</div>
              <div className="text-sm text-cyan-100">Usuários</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">50+</div>
              <div className="text-sm text-cyan-100">Vídeos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">4.9★</div>
              <div className="text-sm text-cyan-100">Avaliação</div>
            </div>
          </div>
        </div>
      </div>

      {/* Seção Direita - Call to Action */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <Card className="w-full max-w-md shadow-2xl border-0">
          <CardContent className="p-8 space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">
                Bem-vindo ao Bio Dentex!
              </h2>
              <p className="text-lg text-gray-600">
                Comece sua jornada para um sorriso perfeito e saudável
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl space-y-3">
                <h3 className="font-semibold text-lg text-center">O que você vai aprender:</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Tipos de aparelhos e suas características</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Rotina diária de cuidados ortodônticos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Como agir em emergências dentárias</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Cuidados especiais com gengiva e higiene</span>
                  </li>
                </ul>
              </div>

              <Button
                onClick={() => router.push("/login")}
                className="w-full h-14 font-bold text-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg"
              >
                Começar Agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <p className="text-center text-sm text-gray-600">
                Junte-se a mais de 10.000 usuários satisfeitos
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
