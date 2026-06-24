import React from 'react'
import one from '../assets/1.jpeg';
import two from '../assets/2.jpeg';
import three from '../assets/3.jpeg';
import four from '../assets/4.jpeg';
import five from '../assets/5.jpeg';
import six from '../assets/6.jpeg';
import seven from '../assets/8.jpeg';

const Gallery = () => {
    return (
        <div className="py-16 bg-gray-50 dark:bg-transparent">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white ">
                        Gallery of Impactful Projects
                    </h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        Explore the transformative power of fintech solutions for NGOs. Each project is a step toward creating a more sustainable, inclusive, and impactful future.
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Image 1 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white transition-transform transform hover:scale-105">
                        <img
                            src={two}
                            alt="Project 1"
                            className="w-full h-56 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-blue-600 bg-opacity-20 transition-opacity opacity-0 group-hover:opacity-100 rounded-lg"></div>
                    </div>

                    {/* Image 2 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white transition-transform transform hover:scale-105">
                        <img
                            src={one}
                            alt="Project 2"
                            className="w-full h-56 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-blue-600 bg-opacity-20 transition-opacity opacity-0 group-hover:opacity-100 rounded-lg"></div>
                    </div>

                    {/* Image 3 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white transition-transform transform hover:scale-105">
                        <img
                            src={four}
                            alt="Project 3"
                            className="w-full h-56 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-blue-600 bg-opacity-20 transition-opacity opacity-0 group-hover:opacity-100 rounded-lg"></div>
                    </div>

                    {/* Image 4 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white transition-transform transform hover:scale-105">
                        <img
                            src={five}
                            alt="Project 4"
                            className="w-full h-56 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-blue-600 bg-opacity-20 transition-opacity opacity-0 group-hover:opacity-100 rounded-lg"></div>
                    </div>

                    {/* Image 5 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white transition-transform transform hover:scale-105">
                        <img
                            src={six}
                            alt="Project 5"
                            className="w-full h-56 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-blue-600 bg-opacity-20 transition-opacity opacity-0 group-hover:opacity-100 rounded-lg"></div>
                    </div>

                    {/* Image 6 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white transition-transform transform hover:scale-105">
                        <img
                            src={seven}
                            alt="Project 6"
                            className="w-full h-56 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-blue-600 bg-opacity-20 transition-opacity opacity-0 group-hover:opacity-100 rounded-lg"></div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Gallery
