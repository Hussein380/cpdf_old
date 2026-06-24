import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const WhatWeDo = () => {
    return (
        <div className="bg-gray-50 dark:bg-gray-800">
            <Navbar />
            <header className="relative bg-white dark:bg-gray-900 dark:bg-transparent text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl text-black dark:text-white md:text-5xl font-extrabold">
                        What <span className="text-yellow-400">We Do</span>
                    </h1>
                    <p className="mt-4 text-lg md:text-xl">
                        Empowering youth, promoting human rights, and strengthening democracy across Kenya.
                    </p>
                </div>
            </header>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Our Programs and Activities</h2>
                        <p className="mt-4 text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                            Through innovative initiatives, CPDF empowers young people and fosters inclusive civic engagement.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                        <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">📚 Civic Education Workshops</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Equipping young people with knowledge and tools to actively participate in governance and decision-making.
                            </p>
                        </div>

                        <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">📢 Advocacy Campaigns</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Raising awareness about human rights, equality, and good governance to inspire change.
                            </p>
                        </div>

                        <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">💻 ICT Centers</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Bridging the digital divide by providing technological training and access to resources.
                            </p>
                        </div>

                        <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">🤝 Community Engagement</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Promoting dialogue and collaboration among diverse groups to strengthen democratic values.
                            </p>
                        </div>

                        <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">🌟 Youth Empowerment Programs</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Fostering leadership and active participation of youth in creating a just and inclusive society.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-100 dark:bg-gray-900 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Key Objectives</h2>
                        <ul className="mt-4 text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto list-disc list-inside">
                            <li>Promote human rights and good governance.</li>
                            <li>Advocate for non-discrimination and equality.</li>
                            <li>Eradicate tribalism and foster unity in diversity.</li>
                            <li>Empower youth through civic education and ICT programs.</li>
                            <li>Strengthen democratic institutions and values.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="bg-white dark:bg-transparent py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold dark:text-white">Join Us in Strengthening Democracy</h2>
                    <p className="mt-4 text-lg max-w-2xl mx-auto dark:text-gray-300">
                        Partner with us or become a member to contribute to a democratic and just future.
                    </p>
                    <a
                        href="/membership"
                        className="mt-6 inline-block bg-white text-blue-600 px-6 py-3 rounded-lg shadow-lg font-medium hover:bg-gray-100"
                    >
                        Learn More
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default WhatWeDo;
