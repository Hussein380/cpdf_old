import React from "react";
import ke29 from '../assets/29.jpeg';
import ke30 from '../assets/30.jpeg';
import ke31 from '../assets/31.jpeg';

const FeaturedStories = () => {
    return (
        <section className="bg-white dark:bg-gray-700 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
                        Featured <span className="text-primary">Stories</span>
                    </h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                        Explore inspiring stories of youth empowerment, leadership, and transformation in Kenya's political landscape.
                    </p>
                </div>

                <div className="mt-12 grid gap-12 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
                    <div className="flex flex-col rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                        <div className="relative">
                            <img
                                src={ke29}
                                alt="Youth Leadership"
                                className="w-full h-56 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-75"></div>
                        </div>
                        <div className="p-6 flex flex-col justify-between flex-grow">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Empowering Youth in Political Leadership
                            </h3>
                            <p className="mt-3 text-gray-600 dark:text-gray-300">
                                By fostering leadership skills through intensive training programs, we empowered over 100 youth leaders to take active roles in shaping their political futures.
                            </p>
                            <a
                                href="#"
                                className="mt-4 inline-block text-primary font-bold hover:underline"
                            >
                                Read Full Story →
                            </a>
                        </div>
                    </div>

                    {/* Story 2 */}
                    <div className="flex flex-col rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                        <div className="relative">
                            <img
                                src={ke30}
                                alt="Youth Empowerment"
                                className="w-full h-56 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-75"></div>
                        </div>
                        <div className="p-6 flex flex-col justify-between flex-grow">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Bridging the Gap Between Youth and Politics
                            </h3>
                            <p className="mt-3 text-gray-600 dark:text-gray-300">
                                Through grassroots outreach, we connected youth across Kenya to political parties, fostering inclusive dialogue and providing pathways for greater political representation.
                            </p>
                            <a
                                href="#"
                                className="mt-4 inline-block text-primary font-bold hover:underline"
                            >
                                Read Full Story →
                            </a>
                        </div>
                    </div>

                    {/* Story 3 */}
                    <div className="flex flex-col rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                        <div className="relative">
                            <img
                                src={ke31}
                                alt="Youth and Peacebuilding"
                                className="w-full h-56 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-75"></div>
                        </div>
                        <div className="p-6 flex flex-col justify-between flex-grow">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Promoting Peace Through Youth-Led Initiatives
                            </h3>
                            <p className="mt-3 text-gray-600 dark:text-gray-300">
                                Through youth-led peacebuilding forums, we facilitated dialogue between political parties and youth leaders, promoting national cohesion and preventing election-related violence.
                            </p>
                            <a
                                href="#"
                                className="mt-4 inline-block text-primary font-bold hover:underline"
                            >
                                Read Full Story →
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                        Have a story to share about the transformative power of youth in politics?
                    </p>
                    <a
                        href="/share-your-story"
                        className="mt-4 inline-block bg-primary text-white px-6 py-3 rounded-md font-bold hover:bg-blue-700 transition duration-200"
                    >
                        Share Your Story
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FeaturedStories;
