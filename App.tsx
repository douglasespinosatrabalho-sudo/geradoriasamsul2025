import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { OptionSelector } from './components/OptionSelector';
import { GeneratedImageDisplay } from './components/GeneratedImageDisplay';
import { generateFurnitureImage } from './services/geminiService';
import { ROOM_TYPES, FURNITURE_STYLES } from './constants';
import { PhotoIcon } from './components/icons/PhotoIcon';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<string>(ROOM_TYPES[0].value);
  const [selectedStyle, setSelectedStyle] = useState<string>(FURNITURE_STYLES[0].value);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
    setGeneratedImageUrl(null);
    setError(null);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!imageFile) {
      setError("Por favor, selecione uma imagem primeiro.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const base64Image = await generateFurnitureImage(imageFile, selectedRoom, selectedStyle);
      const imageUrl = `data:image/png;base64,${base64Image}`;
      setGeneratedImageUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setError("Ocorreu um erro ao gerar a imagem. Por favor, tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, selectedRoom, selectedStyle]);

  return (
    <div className="min-h-screen bg-red-50 text-zinc-800 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Coluna de Controles */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-red-100/80 flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-red-700">Personalize seu Ambiente</h2>
            
            <div>
              <label className="block text-sm font-semibold text-zinc-700 mb-2">1. Faça o upload da foto do cômodo</label>
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>

            <OptionSelector
              label="2. Selecione o tipo de cômodo"
              options={ROOM_TYPES}
              selectedValue={selectedRoom}
              onValueChange={setSelectedRoom}
            />

            <OptionSelector
              label="3. Escolha o estilo da decoração"
              options={FURNITURE_STYLES}
              selectedValue={selectedStyle}
              onValueChange={setSelectedStyle}
            />
            
            <button
              onClick={handleGenerateClick}
              disabled={!imageFile || isLoading}
              className="w-full mt-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-red-500/30 hover:from-red-700 hover:to-red-800 transition-all duration-300 disabled:from-red-300 disabled:to-red-400 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Gerando...
                </>
              ) : "Gerar Decoração"}
            </button>
             {error && <p className="text-sm text-red-600 mt-2 text-center">{error}</p>}
          </div>

          {/* Coluna de Imagens */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-red-100/80 flex flex-col items-center justify-center min-h-[400px]">
             <h2 className="text-2xl font-bold text-red-700 mb-4 self-start">Resultado</h2>
             <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col items-center">
                    <h3 className="font-semibold text-zinc-600 mb-2">Original</h3>
                    <div className="w-full aspect-square bg-red-50/50 rounded-lg flex items-center justify-center border-2 border-dashed border-red-200/80">
                        {imagePreviewUrl ? (
                            <img src={imagePreviewUrl} alt="Preview" className="w-full h-full object-cover rounded-lg"/>
                        ) : (
                           <div className="text-center text-red-400 font-medium">
                                <PhotoIcon className="mx-auto h-12 w-12" />
                                <p>Sua imagem aparecerá aqui</p>
                           </div>
                        )}
                    </div>
                </div>
                 <div className="flex flex-col items-center">
                    <h3 className="font-semibold text-zinc-600 mb-2">Gerado com IA</h3>
                    <GeneratedImageDisplay imageUrl={generatedImageUrl} isLoading={isLoading} />
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;