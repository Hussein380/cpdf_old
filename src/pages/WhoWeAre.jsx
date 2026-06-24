import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const WhoWeAre = () => {
    return (
        <div className="bg-gray-50">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-white dark:bg-gray-800 text-black dark:text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold">Who We Are</h1>
                    <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
                        The Cross Party Democracy Forum (CPDF) is a Kenyan-based organization dedicated to promoting human rights, good governance, and empowering youth to actively participate in shaping a democratic and just future.
                    </p>
                </div>
            </section>

            {/* Mission and Vision Section */}
            <section className="py-16 bg-transparent dark:bg-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-12 md:grid-cols-2 items-center">
                        {/* Mission */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Our Mission</h2>
                            <p className="text-gray-600 leading-relaxed dark:text-gray-300">
                                Empower young people to participate in civic engagements and decision-making processes for a better future.
                            </p>
                        </div>

                        {/* Vision */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800  dark:text-white mb-4">Our Vision</h2>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                Positively nourish the mindset to empower the future generation.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-extrabold mb-8">Our Core Values</h2>
                    <div className="grid gap-8 md:grid-cols-4">
                        {/* Value 1 */}
                        <div className="p-6 bg-white text-gray-800 rounded-lg shadow-lg">
                            <h3 className="text-xl font-bold mb-2">Transparency</h3>
                            <p className="text-gray-600">
                                Upholding openness in all organizational activities.
                            </p>
                        </div>

                        {/* Value 2 */}
                        <div className="p-6 bg-white text-gray-800 rounded-lg shadow-lg">
                            <h3 className="text-xl font-bold mb-2">Accountability</h3>
                            <p className="text-gray-600">
                                Responsibility in all actions and decisions.
                            </p>
                        </div>

                        {/* Value 3 */}
                        <div className="p-6 bg-white text-gray-800 rounded-lg shadow-lg">
                            <h3 className="text-xl font-bold mb-2">Inclusivity</h3>
                            <p className="text-gray-600">
                                Ensuring everyone has a voice, regardless of background.
                            </p>
                        </div>

                        {/* Value 4 */}
                        <div className="p-6 bg-white text-gray-800 rounded-lg shadow-lg">
                            <h3 className="text-xl font-bold mb-2">Rule of Law</h3>
                            <p className="text-gray-600">
                                Advocating for fairness and justice.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default WhoWeAre;
