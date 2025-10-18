
import React from 'react';

export const Spinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center my-10">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600 text-lg">Generating your PDF, please wait...</p>
    </div>
);
   