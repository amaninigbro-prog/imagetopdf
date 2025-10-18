
import React from 'react';

interface AlertProps {
    message: string;
}

export const Alert: React.FC<AlertProps> = ({ message }) => {
    if (!message) return null;
    return (
        <div className="mt-6 p-4 w-full bg-red-100 border border-red-400 text-red-700 rounded-lg text-center" role="alert">
            <p>{message}</p>
        </div>
    );
};
   