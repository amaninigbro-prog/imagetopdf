
import React, { MutableRefObject } from 'react';
import type { ImageFile } from '../types';

interface ImagePreviewGridProps {
    images: ImageFile[];
    removeImage: (id: string) => void;
    dragItem: MutableRefObject<number | null>;
    dragOverItem: MutableRefObject<number | null>;
    handleSort: () => void;
}

export const ImagePreviewGrid: React.FC<ImagePreviewGridProps> = ({ images, removeImage, dragItem, dragOverItem, handleSort }) => {
    if (images.length === 0) return null;

    return (
        <div className="mt-8">
            <p className="text-center text-gray-600 mb-4">You can drag and drop images to reorder them.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {images.map((image, index) => (
                    <div 
                        key={image.id}
                        className="relative group aspect-square border border-gray-200 rounded-lg overflow-hidden shadow-sm transition-transform duration-300 hover:shadow-md hover:-translate-y-1 cursor-grab"
                        draggable
                        onDragStart={() => (dragItem.current = index)}
                        onDragEnter={() => (dragOverItem.current = index)}
                        onDragEnd={handleSort}
                        onDragOver={(e) => e.preventDefault()}
                    >
                        <img 
                            src={image.url} 
                            alt={image.file.name}
                            className="w-full h-full object-cover" 
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                          <span className="text-white font-bold text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">{index + 1}</span>
                        </div>
                        <button 
                            onClick={() => removeImage(image.id)}
                            className="absolute top-1 right-1 bg-white bg-opacity-70 hover:bg-opacity-100 text-gray-800 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100"
                            aria-label="Remove image"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
   