
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { FileUploader } from './components/FileUploader';
import { ImagePreviewGrid } from './components/ImagePreviewGrid';
import { ActionButtons } from './components/ActionButtons';
import { Footer } from './components/Footer';
import { Alert } from './components/Alert';
import { Spinner } from './components/Spinner';
import type { ImageFile } from './types';

// Using global jspdf from cdn
declare const jspdf: any;

const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

const App: React.FC = () => {
    const [imageFiles, setImageFiles] = useState<ImageFile[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const dragItem = useRef<number | null>(null);
    const dragOverItem = useRef<number | null>(null);

    useEffect(() => {
        // Cleanup object URLs to prevent memory leaks
        return () => {
            imageFiles.forEach(file => URL.revokeObjectURL(file.url));
        };
    }, [imageFiles]);

    const handleFileChange = (files: FileList) => {
        setError(null);
        setPdfUrl(null);
        const newFiles: ImageFile[] = [];
        const existingFiles = [...imageFiles];

        for (const file of Array.from(files)) {
            if (!file.type.startsWith('image/')) {
                setError(`File "${file.name}" is not a valid image file. Please upload only images.`);
                setTimeout(() => setError(null), 5000);
                return;
            }
            if (file.size > MAX_FILE_SIZE_BYTES) {
                setError(`File "${file.name}" is too large (max ${MAX_FILE_SIZE_MB}MB).`);
                setTimeout(() => setError(null), 5000);
                return;
            }
            const newFile = {
                id: crypto.randomUUID(),
                file,
                url: URL.createObjectURL(file),
            };
            newFiles.push(newFile);
        }
        
        // Revoke old URLs before setting new state
        existingFiles.forEach(file => URL.revokeObjectURL(file.url));
        setImageFiles(newFiles);
    };

    const removeImage = (id: string) => {
        const fileToRemove = imageFiles.find(f => f.id === id);
        if(fileToRemove) {
            URL.revokeObjectURL(fileToRemove.url);
        }
        setImageFiles(prevFiles => prevFiles.filter(file => file.id !== id));
        if(pdfUrl) setPdfUrl(null);
    };
    
    const handleSort = () => {
        if(dragItem.current === null || dragOverItem.current === null) return;
        
        const newImageFiles = [...imageFiles];
        const draggedItemContent = newImageFiles.splice(dragItem.current, 1)[0];
        newImageFiles.splice(dragOverItem.current, 0, draggedItemContent);
        
        dragItem.current = null;
        dragOverItem.current = null;
        
        setImageFiles(newImageFiles);
    };

    const generatePdf = useCallback(async () => {
        if (imageFiles.length === 0) {
            setError("Please upload at least one image.");
            setTimeout(() => setError(null), 3000);
            return;
        }

        setIsLoading(true);
        setError(null);
        setPdfUrl(null);

        try {
            const { jsPDF } = jspdf;
            const doc = new jsPDF({
                orientation: 'p',
                unit: 'mm',
                format: 'a4'
            });

            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 10;

            for (let i = 0; i < imageFiles.length; i++) {
                const imgFile = imageFiles[i];
                if (i > 0) {
                    doc.addPage();
                }

                const img = new Image();
                img.src = imgFile.url;
                
                await new Promise<void>((resolve) => {
                    img.onload = () => {
                        const imgWidth = img.width;
                        const imgHeight = img.height;
                        const aspectRatio = imgWidth / imgHeight;

                        let finalWidth = pageWidth - margin * 2;
                        let finalHeight = finalWidth / aspectRatio;

                        if (finalHeight > pageHeight - margin * 2) {
                            finalHeight = pageHeight - margin * 2;
                            finalWidth = finalHeight * aspectRatio;
                        }

                        const x = (pageWidth - finalWidth) / 2;
                        const y = (pageHeight - finalHeight) / 2;

                        doc.addImage(img, 'JPEG', x, y, finalWidth, finalHeight);
                        resolve();
                    };
                    img.onerror = () => {
                      setError(`Could not load image: ${imgFile.file.name}`);
                      resolve();
                    }
                });
            }

            const pdfBlob = doc.output('blob');
            const url = URL.createObjectURL(pdfBlob);
            setPdfUrl(url);

        } catch (e) {
            console.error(e);
            setError("An error occurred while generating the PDF. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, [imageFiles]);

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-between p-4 sm:p-6 lg:p-8 text-gray-800">
            <main className="w-full max-w-5xl mx-auto flex flex-col items-center flex-grow">
                <Header />
                <div className="w-full bg-white rounded-2xl shadow-lg p-6 md:p-10 mt-8 transition-all duration-300">
                    <FileUploader onFileChange={handleFileChange} />
                    {error && <Alert message={error} />}
                    {isLoading ? <Spinner /> : (
                        <>
                           <ImagePreviewGrid 
                                images={imageFiles} 
                                removeImage={removeImage}
                                dragItem={dragItem}
                                dragOverItem={dragOverItem}
                                handleSort={handleSort}
                            />
                            <ActionButtons 
                                imagesExist={imageFiles.length > 0} 
                                pdfUrl={pdfUrl} 
                                onGeneratePdf={generatePdf} 
                            />
                        </>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;
   