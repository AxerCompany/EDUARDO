
import React, { useState, useCallback } from 'react';
import RequirementCard from './components/RequirementCard';
import { FileRequirement, ReproductionAnalysis } from './types';
import { analyzeInterface } from './services/geminiService';

const REQUIREMENTS: FileRequirement[] = [
  {
    id: 'screenshot',
    title: 'Screenshot / Mockup',
    description: 'A referência visual mais importante. Sem ela, é impossível saber o posicionamento exato e o feeling da marca.',
    importance: 'critical',
    icon: 'fa-image',
    example: 'Uma imagem .png ou .jpg da página completa ou do componente específico.'
  },
  {
    id: 'html',
    title: 'Estrutura HTML/JSX',
    description: 'Se você já tiver um rascunho da hierarquia de elementos, ajuda a manter a semântica correta.',
    importance: 'important',
    icon: 'fa-code',
    example: '<div class="header"> <nav>...</nav> </div>'
  },
  {
    id: 'css',
    title: 'Estilos (CSS/Tailwind)',
    description: 'Cores hexadecimais, fontes específicas e classes utilitárias. Isso garante a fidelidade visual.',
    importance: 'critical',
    icon: 'fa-palette',
    example: 'bg-indigo-600 text-white font-bold p-4'
  },
  {
    id: 'logic',
    title: 'Regras de Negócio',
    description: 'O que acontece quando clica? Tem algum estado complexo? APIs que precisam ser chamadas?',
    importance: 'important',
    icon: 'fa-gears',
    example: '"Ao clicar em Enviar, valide o email e mostre um modal de sucesso."'
  },
  {
    id: 'assets',
    title: 'Assets (Icons/SVG)',
    description: 'Logos, ícones personalizados e imagens de fundo em alta resolução.',
    importance: 'useful',
    icon: 'fa-folder-open',
    example: 'SVG raw data ou links para ícones do FontAwesome/Lucide.'
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'guide' | 'replicator'>('guide');
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [analysis, setAnalysis] = useState<ReproductionAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image && !prompt) {
      setError('Por favor, envie uma imagem ou descreva o que deseja reproduzir.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeInterface(image || undefined, prompt);
      setAnalysis(result);
    } catch (err: any) {
      setError('Erro ao analisar. Verifique sua chave de API.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white">
              <i className="fas fa-layer-group"></i>
            </div>
            <h1 className="text-xl font-bold text-slate-800">Replica Studio</h1>
          </div>
          <nav className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('guide')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'guide' ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Guia de Arquivos
            </button>
            <button
              onClick={() => setActiveTab('replicator')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeTab === 'replicator' ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              AI Replicator
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {activeTab === 'guide' ? (
          <div className="animate-in fade-in duration-500">
            <div className="mb-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4">O que eu preciso para reproduzir uma página?</h2>
              <p className="text-lg text-slate-600">
                Quanto mais contexto você fornecer, mais precisa será a reprodução. Aqui está o checklist ideal para me enviar:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {REQUIREMENTS.map(req => (
                <RequirementCard key={req.id} requirement={req} />
              ))}
            </div>
            
            <div className="mt-12 bg-indigo-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3">Dica de Ouro: Código Real</h3>
                <p className="text-indigo-100 leading-relaxed">
                  Se você tiver acesso ao <strong>DevTools (F12)</strong>, copiar as classes do Tailwind ou a estrutura DOM diretamente é a maneira mais rápida de clonar uma interface com 100% de fidelidade.
                </p>
              </div>
              <div className="shrink-0">
                <button 
                  onClick={() => setActiveTab('replicator')}
                  className="bg-white text-indigo-900 px-6 py-3 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-lg"
                >
                  Experimentar AI Replicator
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Analisador de Interface</h2>
                  <p className="text-sm text-slate-500">Envie um print e deixe a IA extrair a estrutura</p>
                </div>
                <div className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded">
                  Powered by Gemini 3 Flash
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Upload Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-slate-700">Print da Tela</label>
                    <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-4 hover:border-indigo-400 transition-colors bg-slate-50 group">
                      {image ? (
                        <div className="relative">
                          <img src={image} alt="Preview" className="w-full h-48 object-contain rounded-lg" />
                          <button 
                            onClick={() => setImage(null)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-600 shadow"
                          >
                            <i className="fas fa-times text-xs"></i>
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-48 cursor-pointer">
                          <i className="fas fa-cloud-upload-alt text-3xl text-slate-400 mb-2 group-hover:text-indigo-500 transition-colors"></i>
                          <p className="text-sm text-slate-500">Clique para upload ou arraste</p>
                          <input type="file" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-semibold text-slate-700">Instruções ou Código (Opcional)</label>
                    <textarea 
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Ex: Gostaria de reproduzir este card usando Tailwind e React, mantendo as sombras suaves..."
                      className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none text-sm"
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 text-sm flex items-center gap-3">
                    <i className="fas fa-exclamation-circle"></i>
                    {error}
                  </div>
                )}

                <button 
                  onClick={handleAnalyze}
                  disabled={loading}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${
                    loading 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
                  }`}
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Analisando Interface...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-wand-sparkles"></i>
                      Gerar Blueprint de Reprodução
                    </>
                  )}
                </button>
              </div>

              {/* Analysis Results */}
              {analysis && (
                <div className="p-6 border-t border-slate-100 bg-slate-50 animate-in fade-in zoom-in duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                          <i className="fas fa-align-left text-indigo-500"></i> Resumo da Análise
                        </h3>
                        <p className="text-slate-600 text-sm">{analysis.summary}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                          <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                            <i className="fas fa-sitemap text-indigo-500"></i> Hierarquia
                          </h3>
                          <ul className="space-y-2">
                            {analysis.structure.map((item, i) => (
                              <li key={i} className="text-xs text-slate-600 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                          <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                            <i className="fas fa-paint-brush text-indigo-500"></i> Estilização
                          </h3>
                          <ul className="space-y-2">
                            {analysis.stylingHints.map((item, i) => (
                              <li key={i} className="text-xs text-slate-600 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Complexidade</h4>
                        <div className={`text-lg font-bold flex items-center gap-2 ${
                          analysis.estimatedComplexity === 'Easy' ? 'text-emerald-600' :
                          analysis.estimatedComplexity === 'Medium' ? 'text-amber-600' : 'text-red-600'
                        }`}>
                          <i className="fas fa-gauge-high"></i>
                          {analysis.estimatedComplexity}
                        </div>
                      </div>
                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Stack Recomendada</h4>
                        <div className="text-sm font-medium text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                          {analysis.techStack}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2024 Replica Studio - Criado para acelerar o desenvolvimento de interfaces.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-indigo-600 transition-colors">Documentação</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Exemplos</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
