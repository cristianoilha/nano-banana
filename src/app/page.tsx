"use client";

import { useState } from "react";
import { Sparkles, Image as ImageIcon, Wand2, Download, Loader2, Palette, Camera, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";

const artisticStyles = [
  { value: "anime", label: "Anime", emoji: "🎌" },
  { value: "oil-painting", label: "Pintura a Óleo", emoji: "🎨" },
  { value: "watercolor", label: "Aquarela", emoji: "💧" },
  { value: "cyberpunk", label: "Cyberpunk", emoji: "🌃" },
  { value: "van-gogh", label: "Van Gogh", emoji: "🌻" },
  { value: "picasso", label: "Picasso", emoji: "🎭" },
  { value: "ukiyo-e", label: "Ukiyo-e", emoji: "🗾" },
  { value: "sketch", label: "Esboço", emoji: "✏️" },
  { value: "3d-render", label: "Render 3D", emoji: "🎮" },
  { value: "pixel-art", label: "Pixel Art", emoji: "👾" },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("anime");
  const [intensity, setIntensity] = useState([80]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Por favor, descreva o que você quer criar!");
      return;
    }

    setIsGenerating(true);
    toast.info("Gerando sua obra de arte...");

    // Simulação de geração de imagem
    setTimeout(() => {
      // Usando Unsplash como placeholder para demonstração
      const randomId = Math.floor(Math.random() * 1000);
      setGeneratedImage(`https://images.unsplash.com/photo-${1500000000000 + randomId}?w=800&h=800&fit=crop`);
      setIsGenerating(false);
      toast.success("Imagem gerada com sucesso!");
    }, 3000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        toast.success("Imagem carregada! Agora aplique um filtro.");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      toast.success("Download iniciado!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  ArtGenius AI
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">Transforme ideias em arte</p>
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <Zap className="w-4 h-4" />
              Premium
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            <Card className="border-2 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-purple-600" />
                  Criar Arte com IA
                </CardTitle>
                <CardDescription>
                  Descreva sua visão e deixe a IA criar obras incríveis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="text-to-image" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="text-to-image" className="gap-2">
                      <Sparkles className="w-4 h-4" />
                      Texto para Imagem
                    </TabsTrigger>
                    <TabsTrigger value="image-to-image" className="gap-2">
                      <Camera className="w-4 h-4" />
                      Transformar Foto
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="text-to-image" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="prompt">Descreva sua imagem</Label>
                      <Textarea
                        id="prompt"
                        placeholder="Ex: Um gato samurai em estilo anime, com armadura dourada, em um jardim japonês ao pôr do sol..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="min-h-[120px] resize-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="style">Estilo Artístico</Label>
                      <Select value={style} onValueChange={setStyle}>
                        <SelectTrigger id="style">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {artisticStyles.map((s) => (
                            <SelectItem key={s.value} value={s.value}>
                              {s.emoji} {s.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Intensidade do Estilo: {intensity[0]}%</Label>
                      <Slider
                        value={intensity}
                        onValueChange={setIntensity}
                        min={0}
                        max={100}
                        step={10}
                        className="w-full"
                      />
                    </div>

                    <Button
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2"
                      size="lg"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Gerando Arte...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Gerar Imagem
                        </>
                      )}
                    </Button>
                  </TabsContent>

                  <TabsContent value="image-to-image" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="image-upload">Carregar Imagem</Label>
                      <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
                        <input
                          id="image-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <label htmlFor="image-upload" className="cursor-pointer">
                          <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Clique para carregar uma foto
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            PNG, JPG até 10MB
                          </p>
                        </label>
                      </div>
                    </div>

                    {uploadedImage && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="filter-style">Aplicar Filtro</Label>
                          <Select value={style} onValueChange={setStyle}>
                            <SelectTrigger id="filter-style">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {artisticStyles.map((s) => (
                                <SelectItem key={s.value} value={s.value}>
                                  {s.emoji} {s.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <Button
                          onClick={handleGenerate}
                          disabled={isGenerating}
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white gap-2"
                          size="lg"
                        >
                          {isGenerating ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              Transformando...
                            </>
                          ) : (
                            <>
                              <Palette className="w-5 h-5" />
                              Aplicar Filtro
                            </>
                          )}
                        </Button>
                      </>
                    )}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Quick Styles */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Estilos Populares</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {artisticStyles.slice(0, 6).map((s) => (
                    <Button
                      key={s.value}
                      variant={style === s.value ? "default" : "outline"}
                      onClick={() => setStyle(s.value)}
                      className="gap-2 justify-start"
                    >
                      <span className="text-lg">{s.emoji}</span>
                      <span className="text-xs">{s.label}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Preview */}
          <div className="space-y-6">
            <Card className="border-2 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-pink-600" />
                  Resultado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden relative">
                  {isGenerating ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                      <Loader2 className="w-16 h-16 animate-spin text-purple-600" />
                      <p className="text-sm text-gray-600 dark:text-gray-400 animate-pulse">
                        Criando sua obra-prima...
                      </p>
                    </div>
                  ) : generatedImage ? (
                    <>
                      <img
                        src={generatedImage}
                        alt="Generated artwork"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-4 right-4 flex gap-2">
                        <Button
                          onClick={handleDownload}
                          size="icon"
                          className="bg-white/90 hover:bg-white text-gray-900 shadow-lg"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
                      <Sparkles className="w-16 h-16 text-gray-400" />
                      <p className="text-gray-600 dark:text-gray-400">
                        Sua arte aparecerá aqui
                      </p>
                      <p className="text-sm text-gray-500">
                        Descreva sua visão e clique em gerar
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
                <CardContent className="pt-6">
                  <Sparkles className="w-8 h-8 text-purple-600 mb-2" />
                  <h3 className="font-semibold mb-1">IA Avançada</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Tecnologia de ponta para resultados incríveis
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-blue-200 dark:border-blue-800">
                <CardContent className="pt-6">
                  <Zap className="w-8 h-8 text-blue-600 mb-2" />
                  <h3 className="font-semibold mb-1">Super Rápido</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Gere imagens em segundos
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <section className="mt-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Galeria de Inspiração</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Veja o que outros criadores estão fazendo
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Card key={i} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
                <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 relative">
                  <img
                    src={`https://images.unsplash.com/photo-${1500000000000 + i * 100}?w=400&h=400&fit=crop`}
                    alt={`Gallery ${i}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Criado com 💜 usando ArtGenius AI - Transforme suas ideias em arte
          </p>
        </div>
      </footer>
    </div>
  );
}
