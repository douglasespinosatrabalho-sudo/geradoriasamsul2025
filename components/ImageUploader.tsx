import React, { useCallback, useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  }, [onImageUpload]);

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-red-200/80 border-dashed rounded-md cursor-pointer hover:border-red-400 transition-colors"
    >
      <div className="space-y-1 text-center">
        <UploadIcon className="mx-auto h-12 w-12 text-red-300" />
        <div className="flex text-sm text-zinc-600">
          <p className="pl-1">
            <span className="font-semibold text-red-600">Clique para enviar</span> ou arraste e solte
          </p>
          <input
            ref={fileInputRef}
            id="file-upload"
            name="file-upload"
            type="file"
            className="sr-only"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleFileChange}
          />
        </div>
        <p className="text-xs text-zinc-500">PNG, JPG, WEBP até 10MB</p>
      </div>
    </div>
  );
};