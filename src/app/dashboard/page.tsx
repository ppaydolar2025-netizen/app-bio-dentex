"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Smile, 
  Video, 
  Calendar, 
  AlertCircle, 
  Gift, 
  CreditCard,
  LogOut,
  Menu,
  X,
  Sparkles,
  Clock,
  Shield,
  Heart
} from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name?: string; email: string } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("biodentex_user");
    if (!userData) {
      router.push("/");
    } else {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("biodentex_user");
    router.push("/");
  };

  if (!user) return null;

  const menuItems = [
    {
      icon: Video,
      title: "Tipos de Aparelhos",
      description: "Vídeos e fotos educativas sobre cada tipo",
      badge: "50+ vídeos",
      color: "from-blue-500 to-cyan-500",
      href: "/aparelhos"
    },
    {
      icon: Calendar,
      title: "Rotina Diária",
      description: "Seu roteiro personalizado de cuidados",
      badge: "Essencial",
      color: "from-purple-500 to-pink-500",
      href: "/rotina"
    },
    {
      icon: AlertCircle,
      title: "Emergências",
      description: "Dente quebrado, siso, massinha e mais",
      badge: "SOS",
      color: "from-red-500 to-orange-500",
      href: "/emergencias"
    },
    {
      icon: Gift,
      title: "Oferta Especial",
      description: "Desconto exclusivo para você!",
      badge: "30% OFF",
      color: "from-green-500 to-emerald-500",
      href: "/oferta"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header/Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-xl">
                <Smile className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Bio Dentex
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Olá, <span className="font-semibold">{user.name || user.email}</span>
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sair
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="space-y-2">
                <p className="text-sm text-gray-600 px-2">
                  Olá, <span className="font-semibold">{user.name || user.email}</span>
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="w-full gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Bem-vindo ao Bio Dentex! 👋
          </h1>
          <p className="text-lg text-gray-600">
            Seu guia completo para cuidados ortodônticos está aqui
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Vídeos Assistidos</p>
                  <p className="text-3xl font-bold mt-1">12</p>
                </div>
                <Video className="w-10 h-10 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Dias de Rotina</p>
                  <p className="text-3xl font-bold mt-1">45</p>
                </div>
                <Calendar className="w-10 h-10 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Conquistas</p>
                  <p className="text-3xl font-bold mt-1">8</p>
                </div>
                <Sparkles className="w-10 h-10 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {menuItems.map((item, index) => (
            <Card
              key={index}
              className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group overflow-hidden"
              onClick={() => router.push(item.href)}
            >
              <div className={`h-2 bg-gradient-to-r ${item.color}`} />
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className={`bg-gradient-to-br ${item.color} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="font-semibold">
                    {item.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl mt-4">{item.title}</CardTitle>
                <CardDescription className="text-base">
                  {item.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Featured Content */}
        <Card className="border-0 shadow-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-6 h-6" />
                  <Badge variant="secondary" className="bg-white/20 text-white border-0">
                    NOVO
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Conteúdo Premium Desbloqueado!
                </h3>
                <p className="text-lg opacity-90 mb-4">
                  Acesse vídeos exclusivos sobre técnicas avançadas de higiene e cuidados especiais
                </p>
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 font-semibold"
                >
                  Explorar Agora
                </Button>
              </div>
              <div className="flex gap-4">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-semibold">2h de conteúdo</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Certificado</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center">
                  <Heart className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Suporte 24/7</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
