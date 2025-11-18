
import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { ImageIcon } from './icons/ImageIcon';

interface ResultDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
  hasOriginalImage: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center bg-gray-700/50 rounded-lg animate-pulse">
      <ImageIcon className="h-16 w-16 text-gray-500" />
      <p className="mt-4 text-gray-400">Generating your masterpiece...</p>
      <div className="mt-2 text-xs text-gray-500 max-w-xs text-center">
        <p>This can take a moment. The AI is working its magic!</p>
      </div>
  </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, isLoading, error, hasOriginalImage }) => {
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-xl font-semibold mb-3 text-primary-300">3. Your Edited Image</h2>
      <div className="relative flex-grow rounded-lg border-2 border-gray-700 flex items-center justify-center overflow-hidden aspect-video bg-gray-900/30">
        {isLoading && <LoadingSkeleton />}
        {!isLoading && error && (
          <div className="text-center p-4">
            <p className="text-red-400 font-semibold">An Error Occurred</p>
            <p className="text-sm text-gray-400 mt-1">{error}</p>
          </div>
        )}
        {!isLoading && !error && imageUrl && (
          <>
            <img src={imageUrl} alt="Generated" className="w-full h-full object-contain" />
            <a
              href={imageUrl}
              download="edited-image.png"
              className="absolute bottom-3 right-3 bg-primary-600 text-white py-2 px-4 rounded-full text-sm font-semibold hover:bg-primary-700 transition-all duration-300 backdrop-blur-sm border border-white/10 flex items-center gap-2"
            >
              <DownloadIcon className="h-4 w-4" />
              Download
            </a>
          </>
        )}
        {!isLoading && !error && !imageUrl && (
            <div className="text-center p-4">
                <ImageIcon className="h-16 w-16 text-gray-600 mx-auto" />
                <p className="mt-4 text-gray-400">Your generated image will appear here.</p>
                {!hasOriginalImage && <p className="text-sm text-gray-500">Start by uploading an image.</p>}
            </div>
        )}
      </div>
    </div>
  );
};
