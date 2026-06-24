import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const GalleryPage = () => {
    const [images, setImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        const importImages = async () => {
            const imageModules = await Promise.all(
                Array.from({ length: 20 }, (_, i) =>
                    import(`../assets/${i + 1}.jpeg`).then((module) => module.default)
                )
            );
            setImages(shuffleArray(imageModules));
        };

        importImages();
    }, []);

    const shuffleArray = (array) => {
        return array.sort(() => Math.random() - 0.5);
    };

    const getRandomStyle = () => {
        const rowSpan = Math.floor(Math.random() * 3) + 1;
        const colSpan = Math.floor(Math.random() * 3) + 1;
        return {
            gridRow: `span ${rowSpan}`,
            gridColumn: `span ${colSpan}`,
        };
    };

    return (
        <>
            <Navbar />
            <div className="bg-gray-100 dark:bg-transparent min-h-screen p-4">
                <div
                    className="grid gap-4"
                    style={{
                        gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                        gridAutoRows: '100px',
                    }}
                >
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="relative overflow-hidden rounded-lg shadow-md bg-white cursor-pointer"
                            style={getRandomStyle()}
                            onClick={() => setSelectedImage(src)}
                        >
                            <img
                                src={src}
                                alt={`Gallery Image ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {selectedImage && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                    <div className="relative max-h-[90vh] w-auto">
                        <img
                            src={selectedImage}
                            alt="Full Image"
                            className="w-auto max-h-[90vh] object-cover rounded-lg"
                        />
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
            <Footer />
        </>
    );
};

export default GalleryPage;
