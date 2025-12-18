import React, { useState, useEffect } from 'react';
import { AlertCircle, Activity, Zap, Bug, LogOut } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import AnalysisChart from './components/AnalysisChart';
import FoodItemsList from './components/FoodItemsList';
import ApiKeyInput from './components/ApiKeyInput';
import { analyzeFoodImage } from './services/geminiService';
import { AnalysisStatus, NutritionAnalysis } from './types';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<NutritionAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Check for saved key on load
  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) {
        setApiKey(savedKey);
    }
  }, []);

  const handleSaveKey = (key: string) => {
      localStorage.setItem('gemini_api_key', key);
      setApiKey(key);
  };

  const handleLogout = () => {
      localStorage.removeItem('gemini_api_key');
      setApiKey(null);
      setResult(null);
      setStatus(AnalysisStatus.IDLE);
  };

  const handleImageSelect = async (base64Image: string) => {
    if (!apiKey) return;

    setStatus(AnalysisStatus.LOADING);
    setError(null);
    setResult(null);

    try {
      const analysisData = await analyzeFoodImage(base64Image, apiKey);
      setResult(analysisData);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      let errorMessage = "Паучье чутье подвело! Проверь сеть и попробуй снова.";
      
      if (err.message && err.message.includes('API Key')) {
          errorMessage = "Неверный API ключ или доступ запрещен.";
      }
      
      setError(errorMessage);
      setStatus(AnalysisStatus.ERROR);
    }
  };

  // If no API key, show login screen
  if (!apiKey) {
      return <ApiKeyInput onSave={handleSaveKey} />;
  }

  return (
    <div className="min-h-screen relative font-sans halftone-bg pb-20">
      
      {/* Background Decors */}
      <div className="web-overlay"></div>
      
      {/* Floating Elements for "busy" look */}
      <div className="fixed top-20 -left-10 w-40 h-40 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="fixed bottom-20 -right-10 w-60 h-60 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-red-600 border-b-4 border-black shadow-[0_4px_0_rgba(0,0,0,0.2)]">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 transform -skew-x-6 bg-black px-4 py-1 border-2 border-white">
            <Bug className="w-6 h-6 text-red-500" />
            <h1 className="text-2xl text-white comic-font tracking-wider transform skew-x-6">
              SPIDEY <span className="text-red-500">NUTRI</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {status === AnalysisStatus.SUCCESS && (
                <button 
                    onClick={() => {
                        setStatus(AnalysisStatus.IDLE);
                        setResult(null);
                    }}
                    className="hidden sm:block bg-blue-600 text-white font-bold px-4 py-1 border-2 border-black shadow-[3px_3px_0px_black] active:translate-y-1 active:shadow-none hover:bg-blue-500 comic-font uppercase text-sm"
                >
                    Новая Миссия
                </button>
            )}
            <button 
                onClick={handleLogout}
                className="bg-slate-800 text-white p-2 border-2 border-black shadow-[3px_3px_0px_black] active:translate-y-1 active:shadow-none hover:bg-slate-700"
                title="Сменить API Ключ"
            >
                <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pt-10 space-y-8 relative z-10">
        
        {/* Intro / Upload State */}
        <div className={`transition-all duration-500 ${status === AnalysisStatus.SUCCESS ? 'hidden' : 'block'}`}>
            <div className="text-center mb-8 relative">
                 {/* Speech Bubble */}
                 <div className="inline-block bg-white border-4 border-black p-6 rounded-[2rem] rounded-bl-none shadow-[8px_8px_0px_rgba(0,0,0,0.8)] relative mb-4">
                    <h2 className="text-4xl comic-font text-slate-900 leading-none mb-2">
                        Привет, <span className="text-red-600">Герой!</span>
                    </h2>
                    <p className="text-lg font-bold text-slate-600 uppercase tracking-tight">
                        Загрузи еду, и я скажу,<br/>хватит ли сил на спасение мира!
                    </p>
                    {/* Bubble Triangle */}
                    <div className="absolute -bottom-4 left-8 w-6 h-6 bg-white border-r-4 border-b-4 border-black transform rotate-45 bg-white"></div>
                 </div>
                 
                 {/* Spider Icon Hanging */}
                 <div className="absolute -top-16 right-0 animate-bounce" style={{ animationDuration: '3s' }}>
                    <div className="w-1 h-16 bg-slate-300 mx-auto"></div>
                    <Bug className="w-12 h-12 text-black fill-red-600" />
                 </div>
            </div>
            
            <ImageUploader 
                onImageSelect={handleImageSelect} 
                isLoading={status === AnalysisStatus.LOADING}
            />

            {status === AnalysisStatus.ERROR && (
                <div className="mt-8 comic-box bg-red-100 p-4 flex items-center gap-4 text-red-900 animate-in slide-in-from-bottom-2">
                    <AlertCircle className="w-8 h-8 flex-shrink-0" />
                    <p className="font-bold uppercase text-lg">{error}</p>
                </div>
            )}
        </div>

        {/* Results Dashboard */}
        {status === AnalysisStatus.SUCCESS && result && (
          <div className="space-y-8 animate-in zoom-in-95 duration-500">
            
            {/* Top Row: Spidey Power & Glycemic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Power Gauge */}
                <div className="comic-box p-4 bg-white relative overflow-hidden group">
                     <div className="absolute -right-4 -bottom-4 text-slate-100 transform rotate-12 group-hover:scale-110 transition-transform">
                        <Zap className="w-32 h-32" />
                     </div>
                     <div className="relative z-10">
                        <span className="bg-red-600 text-white px-2 py-0.5 text-xs font-bold uppercase border border-black inline-block mb-2 transform -rotate-1">
                            Индекс Здоровья
                        </span>
                        <div className="flex items-end gap-2">
                            <span className="text-6xl comic-font text-slate-900 leading-none text-shadow-sm">
                                {result.health_score}
                            </span>
                            <span className="text-xl font-bold text-slate-400 mb-2">/100</span>
                        </div>
                        <div className="w-full h-3 bg-slate-200 border-2 border-black mt-2 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-500" 
                                style={{ width: `${result.health_score}%` }}
                            ></div>
                        </div>
                     </div>
                </div>

                {/* Glycemic Rating */}
                <div className="comic-box p-4 bg-blue-50 relative overflow-hidden">
                    <div className="absolute top-2 right-2">
                         <Activity className="w-8 h-8 text-blue-500 opacity-50" />
                    </div>
                    <span className="bg-blue-600 text-white px-2 py-0.5 text-xs font-bold uppercase border border-black inline-block mb-3 transform rotate-1">
                        Гликемический Уровень
                    </span>
                    <div className="flex flex-col items-center justify-center py-2">
                        <span className={`text-4xl comic-font uppercase ${
                            result.glycemic_rating === 'Low' ? 'text-green-600' : 
                            result.glycemic_rating === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                        } text-shadow-sm transform scale-110`}>
                            {result.glycemic_rating}
                        </span>
                    </div>
                </div>
            </div>

            {/* Verdict Bubble */}
            <div className="relative pl-6">
                <div className="comic-box p-6 bg-yellow-300 transform rotate-1">
                    <h3 className="comic-font text-2xl uppercase mb-2 flex items-center gap-2">
                        <span className="text-red-600">Внимание!</span> Вердикт:
                    </h3>
                    <p className="text-lg font-bold leading-tight font-sans">
                        "{result.summary}"
                    </p>
                </div>
                {/* Spidey Head */}
                <div className="absolute -left-2 -top-6 w-16 h-16 bg-red-600 border-4 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_black] z-20">
                    <div className="text-white">
                        <div className="w-4 h-6 bg-white border-2 border-black rounded-full absolute top-4 left-2 transform rotate-12 clip-eye"></div>
                        <div className="w-4 h-6 bg-white border-2 border-black rounded-full absolute top-4 right-2 transform -rotate-12 clip-eye"></div>
                    </div>
                </div>
            </div>

            {/* Main Chart */}
            <AnalysisChart data={result} />

            {/* List */}
            <FoodItemsList items={result.items} />

            {/* Action Button */}
            <div className="pb-10 pt-4">
                <button 
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTimeout(() => {
                            setStatus(AnalysisStatus.IDLE);
                            setResult(null);
                        }, 300);
                    }}
                    className="w-full py-4 bg-red-600 hover:bg-red-700 text-white text-xl comic-font uppercase tracking-widest border-4 border-black shadow-[6px_6px_0px_black] active:translate-y-1 active:shadow-[2px_2px_0px_black] transition-all"
                >
                    Просканировать ещё!
                </button>
            </div>
          </div>
        )}
      </main>
      
      {/* Decorative Web Lines in Corners */}
      <div className="fixed bottom-0 left-0 w-32 h-32 border-b-0 border-l-0 border-t-2 border-r-2 border-slate-300 rounded-tr-full opacity-30 pointer-events-none transform -scale-x-100"></div>
      <div className="fixed bottom-0 right-0 w-32 h-32 border-b-0 border-r-0 border-t-2 border-l-2 border-slate-300 rounded-tl-full opacity-30 pointer-events-none transform -scale-x-100"></div>
    </div>
  );
};

export default App;