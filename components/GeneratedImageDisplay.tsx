import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface GeneratedImageDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
}

export const GeneratedImageDisplay: React.FC<GeneratedImageDisplayProps> = ({ imageUrl, isLoading }) => {
  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'decoracao-gerada-samsul-imoveis.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="group w-full aspect-square bg-red-50/50 rounded-lg flex items-center justify-center border-2 border-dashed border-red-200/80 relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center z-10 backdrop-blur-md">
          <svg className="animate-spin h-10 w-10 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-red-600 font-semibold">Criando a mágica...</p>
        </div>
      )}
      {imageUrl && !isLoading ? (
        <>
          <img src={imageUrl} alt="Decoração gerada por IA" className="w-full h-full object-cover rounded-lg" />
          <button
            onClick={handleDownload}
            aria-label="Baixar imagem gerada"
            className="absolute top-2 right-2 bg-white/80 p-2 rounded-full text-zinc-800 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white hover:scale-110 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <DownloadIcon className="h-6 w-6" />
          </button>
        </>
      ) : !isLoading && (
        <div className="text-center text-red-400 font-medium">
            <SparklesIcon className="mx-auto h-12 w-12" />
          <p>A decoração gerada aparecerá aqui</p>
        </div>
      )}
    </div>
  );
};
