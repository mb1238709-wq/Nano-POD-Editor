
import React from 'react';
import { EditIcon } from './icons/EditIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <div className="flex items-center space-x-3">
            <EditIcon className="h-8 w-8 text-primary-400" />
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Nano Banana Image Editor
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
