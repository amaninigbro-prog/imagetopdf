
import React from 'react';

interface ActionButtonsProps {
    imagesExist: boolean;
    pdfUrl: string | null;
    onGeneratePdf: () => void;
}

const Button: React.FC<{ onClick?: () => void; children: React.ReactNode; primary?: boolean; href?: string; download?: string; as?: 'a' | 'button' }> = ({ onClick, children, primary, href, download, as = 'button' }) => {
    const baseClasses = "w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 focus:outline-none focus:ring-4 shadow-sm";
    const primaryClasses = "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300";
    const secondaryClasses = "bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-300";

    if (as === 'a') {
        return (
            <a href={href} download={download} className={`${baseClasses} ${secondaryClasses}`}>
                {children}
            </a>
        );
    }

    return (
        <button onClick={onClick} className={`${baseClasses} ${primary ? primaryClasses : secondaryClasses}`}>
            {children}
        </button>
    );
};


export const ActionButtons: React.FC<ActionButtonsProps> = ({ imagesExist, pdfUrl, onGeneratePdf }) => {
    if (!imagesExist) return null;

    return (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {!pdfUrl && (
                <Button onClick={onGeneratePdf} primary>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Gabungkan ke PDF
                </Button>
            )}
            {pdfUrl && (
                <Button as="a" href={pdfUrl} download="converted_images.pdf">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download PDF
                </Button>
            )}
        </div>
    );
};
   