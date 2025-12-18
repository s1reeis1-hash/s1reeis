import React, { useCallback, useRef, useState } from 'react';
import { Camera, X, Crosshair } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, isLoading }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreview(result);
      onImageSelect(result);
    };
    reader.readAsDataURL(file);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoading && e.dataTransfer.files && e.dataTransfer.files[0]) {
        processFile(e.dataTransfer.files[0]);
    }
  }, [onImageSelect, isLoading]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="w-full relative group">
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef}
        onChange={handleFileChange}
        disabled={isLoading}
      />

      {/* Spider HUD Container */}
      <div 
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => !isLoading && fileInputRef.current?.click()}
        className={`
            relative w-full aspect-[4/3] bg-slate-900 border-4 border-black transition-all cursor-pointer overflow-hidden
            shadow-[8px_8px_0px_#ef4444] hover:shadow-[12px_12px_0px_#3b82f6]
            ${isLoading ? 'pointer-events-none' : ''}
        `}
      >
        {/* Decorative HUD Corners */}
        <div className="absolute top-2 left-2 w-8 h-8 border-l-4 border-t-4 border-red-500 z-10"></div>
        <div className="absolute top-2 right-2 w-8 h-8 border-r-4 border-t-4 border-red-500 z-10"></div>
        <div className="absolute bottom-2 left-2 w-8 h-8 border-l-4 border-b-4 border-red-500 z-10"></div>
        <div className="absolute bottom-2 right-2 w-8 h-8 border-r-4 border-b-4 border-red-500 z-10"></div>
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

        {preview ? (
            <>
                <img src={preview} alt="Target" className="w-full h-full object-cover opacity-80" />
                
                {/* Scanning Animation */}
                {isLoading && (
                    <div className="absolute inset-0 z-20 bg-red-900/30">
                        <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_15px_#ef4444] animate-[scan_1.5s_linear_infinite]"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-black border-2 border-red-500 text-red-500 px-4 py-2 font-bold comic-font text-2xl animate-pulse transform rotate-2 shadow-[4px_4px_0px_rgba(0,0,0,0.5)]">
                                АНАЛИЗ ДАННЫХ...
                            </div>
                        </div>
                    </div>
                )}

                {!isLoading && (
                    <div className="absolute top-4 right-4 z-30">
                        <button 
                            onClick={handleClear}
                            className="bg-red-600 hover:bg-red-700 text-white p-2 border-2 border-black shadow-[4px_4px_0px_black] transition-transform active:translate-y-1 active:shadow-none"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                )}
            </>
        ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                 <div className="relative mb-4">
                     <div className="absolute -inset-4 bg-blue-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
                     <Crosshair className="w-16 h-16 text-white" />
                 </div>
                 <h3 className="text-3xl comic-font text-white uppercase tracking-wider mb-2 text-shadow-black">
                     Загрузи фото
                 </h3>
                 <p className="text-blue-200 font-bold bg-blue-900/50 px-3 py-1 rounded border border-blue-500/50">
                     Нажми для сканирования
                 </p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;