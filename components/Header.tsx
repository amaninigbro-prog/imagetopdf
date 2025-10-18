
import React from 'react';

export const Header: React.FC = () => (
    <header className="text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Image to <span className="text-blue-600">PDF</span> Converter
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Unggah beberapa foto dan ubah menjadi satu file PDF hanya dengan satu klik.
        </p>
    </header>
);
   