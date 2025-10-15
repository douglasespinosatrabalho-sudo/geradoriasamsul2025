import React from 'react';
import { HomeIcon } from './icons/HomeIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md border-b border-red-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
             <HomeIcon className="h-10 w-10 text-red-600" />
            <h1 className="text-3xl font-bold text-red-700 ml-3">
              Samsul Imóveis
            </h1>
          </div>
           <p className="hidden md:block text-zinc-500">Seu decorador virtual com IA</p>
        </div>
      </div>
    </header>
  );
};