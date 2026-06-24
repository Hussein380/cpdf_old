import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const StrategicPlan = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <Navbar />
            <main className="flex-grow">
                <section className="relative py-16">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900"></div>
                    <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
                        {/* Header */}
                        <div className="text-center">
                            <h1 className="text-5xl font-extrabold mb-4 tracking-tight text-gray-800 dark:text-gray-100">
                                Strategic <span className="text-blue-600 dark:text-blue-400">Plan</span>
                            </h1>
                            <p className="mt-4 text-lg max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
                                Empowering youth and strengthening democracy through transparent governance and inclusive civic engagement.
                            </p>
                        </div>

                        {/* Strategic Plan Sections */}
                        <div className="mt-20 space-y-24">
                            {/* Vision */}
                            <div className="flex flex-col lg:flex-row items-center space-y-12 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                                        🌟 Vision
                                    </h2>
                                    <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                                        Positively nourish the mindset to empower the future generation, creating a democratic and just society for all.
                                    </p>
                                </div>
                                <div className="lg:w-1/2">
                                    <img
                                        src="https://images.unsplash.com/photo-1573164713347-df1a01b707ea"
                                        alt="Vision"
                                        className="rounded-lg shadow-lg transform transition-transform hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Objectives */}
                            <div className="flex flex-col lg:flex-row-reverse items-center space-y-12 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                                        🎯 Objectives
                                    </h2>
                                    <ul className="list-disc list-inside text-lg text-gray-600 dark:text-gray-300">
                                        <li>Promote human rights and good governance.</li>
                                        <li>Advocate for non-discrimination and equality.</li>
                                        <li>Eradicate tribalism and foster unity in diversity.</li>
                                        <li>Empower youth through civic education and ICT programs.</li>
                                        <li>Strengthen democratic values and institutions.</li>
                                    </ul>
                                </div>
                                <div className="lg:w-1/2">
                                    <img
                                        src="https://images.unsplash.com/photo-1555967526-055e15f3f77e"
                                        alt="Objectives"
                                        className="rounded-lg shadow-lg transform transition-transform hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Strategies */}
                            <div className="flex flex-col lg:flex-row items-center space-y-12 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                                        📈 Strategies
                                    </h2>
                                    <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                                        CPDF’s strategies focus on fostering youth engagement through workshops, ICT centers, and community dialogues while promoting transparency and accountability in governance.
                                    </p>
                                </div>
                                <div className="lg:w-1/2">
                                    <img
                                        src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
                                        alt="Strategies"
                                        className="rounded-lg shadow-lg transform transition-transform hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Achievements */}
                            <div className="flex flex-col lg:flex-row-reverse items-center space-y-12 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                                        🏆 Achievements
                                    </h2>
                                    <ul className="list-disc list-inside text-lg text-gray-600 dark:text-gray-300">
                                        <li>Conducted over 50 civic education workshops across Kenya.</li>
                                        <li>Established 5 ICT centers for youth empowerment in marginalized communities.</li>
                                        <li>Successfully campaigned for anti-tribalism policies at community levels.</li>
                                        <li>Partnered with global institutions to promote democratic values.</li>
                                    </ul>
                                </div>
                                <div className="lg:w-1/2">
                                    <img
                                        src="https://images.unsplash.com/photo-1527250392774-cc1ecaf31aa5"
                                        alt="Achievements"
                                        className="rounded-lg shadow-lg transform transition-transform hover:scale-105"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default StrategicPlan;
