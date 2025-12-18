import React, { useState } from 'react';
import { Key, ShieldCheck, ExternalLink } from 'lucide-react';

interface ApiKeyInputProps {
  onSave: (key: string) => void;
}

const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ onSave }) => {
  const [inputKey, setInputKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputKey.trim()) {
      onSave(inputKey.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effect */}
      <div className="web-overlay"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-slate-900 opacity-90 z-0"></div>

      <div className="max-w-md w-full relative z-10 animate-in zoom-in-95 duration-500">
        <div className="comic-box p-8 bg-white text-center transform rotate-1">
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-600 p-4 border-4 border-black rounded-full shadow-[4px_4px_0px_black]">
                <ShieldCheck className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-3xl comic-font mt-6 mb-2 uppercase text-slate-900">
                Доступ <span className="text-red-600">S.H.I.E.L.D.</span>
            </h2>
            <p className="text-slate-600 font-bold mb-6 leading-tight">
                Для активации протокола "NutriScan" требуется идентификационный ключ Gemini API.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                    <Key className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <input 
                        type="password" 
                        value={inputKey}
                        onChange={(e) => setInputKey(e.target.value)}
                        placeholder="Вставь свой API Key сюда"
                        className="w-full pl-10 pr-4 py-3 bg-slate-100 border-2 border-black font-mono text-sm focus:outline-none focus:bg-white focus:border-blue-500 transition-colors shadow-[4px_4px_0px_#cbd5e1]"
                    />
                </div>

                <button 
                    type="submit"
                    disabled={!inputKey.trim()}
                    className="w-full py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xl comic-font uppercase tracking-widest border-2 border-black shadow-[4px_4px_0px_black] active:translate-y-1 active:shadow-none transition-all"
                >
                    Активировать
                </button>
            </form>

            <div className="mt-6 pt-4 border-t-2 border-dashed border-slate-300">
                <a 
                    href="https://aistudio.google.com/app/apikey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-800 font-bold text-sm hover:underline"
                >
                    <ExternalLink className="w-4 h-4" />
                    Получить ключ бесплатно (Google AI Studio)
                </a>
            </div>
        </div>
        
        <div className="text-center mt-4 text-white/50 text-xs font-mono">
            Ключ сохраняется только в твоем браузере.
        </div>
      </div>
    </div>
  );
};

export default ApiKeyInput;