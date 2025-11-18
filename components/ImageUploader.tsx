
import React, { useRef, useState } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { ImageIcon } from './icons/ImageIcon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imageUrl: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, imageUrl }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  const handleUploadClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex-grow flex flex-col">
      <h2 className="text-xl font-semibold mb-3 text-primary-300">1. Upload Your Image</h2>
      <div className="relative flex-grow rounded-lg border-2 border-dashed border-gray-600 hover:border-primary-400 transition-colors duration-300 flex items-center justify-center overflow-hidden aspect-video">
        <input
          type="file"
          ref={inputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <label
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`w-full h-full flex flex-col items-center justify-center cursor-pointer transition-colors duration-300 ${isDragging ? 'bg-primary-500/10' : 'bg-gray-700/20'}`}
        >
          {imageUrl ? (
            <img src={imageUrl} alt="Preview" className="w-full h-full object-contain" />
          ) : (
            <div className="text-center p-4">
              <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-400">
                <span className="font-semibold text-primary-400">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          )}
        </label>
        {imageUrl && (
          <button
            onClick={handleUploadClick}
            className="absolute bottom-3 right-3 bg-gray-900/70 text-white py-2 px-4 rounded-full text-sm font-semibold hover:bg-primary-600 transition-all duration-300 backdrop-blur-sm border border-white/10"
          >
            Change Image
          </button>
        )}
      </div>
    </div>
  );
};
