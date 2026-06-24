import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const OurProfile = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <Navbar />
            <main className="flex-grow">
                {/* Hero Section */}
                <section className="relative py-16">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900"></div>
                    <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-5xl font-extrabold tracking-tight mb-4">
                                Our <span className="text-primary">Profile</span>
                            </h1>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                                Learn about our journey, values, and impact as we empower youth and strengthen democracy.
                            </p>
                        </div>
                    </div>
                </section>

                {/* About Us Section */}
                <section className="py-16 bg-gray-50 dark:bg-gray-800">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">📖 About Us</h2>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                            The Cross Party Democracy Forum (CPDF) is a Kenyan-based NGO dedicated to promoting human rights,
                            good governance, and inclusive civic engagement. We empower young people to actively shape a democratic and just future.
                        </p>
                    </div>
                </section>

                {/* Mission and Vision Section */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">🌟 Our Mission</h3>
                                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                                    Empower young people to participate in civic engagements and decision-making processes for a better future.
                                </p>
                            </div>
                            <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">🌍 Our Vision</h3>
                                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                                    Positively nourish the mindset to empower the future generation.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Core Values Section */}
                <section className="py-16 bg-gray-50 dark:bg-gray-800">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">✨ Core Values</h2>
                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div>
                                <h3 className="text-xl font-semibold text-primary">Transparency</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">Upholding openness in all organizational activities.</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-primary">Accountability</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">Responsibility in all actions and decisions.</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-primary">Inclusivity</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">Ensuring everyone has a voice, regardless of background.</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-primary">Rule of Law</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">Advocating for fairness and justice.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Programs and Activities Section */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100">📋 Programs & Activities</h2>
                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Civic Education Workshops</h3>
                                <p className="mt-4 text-gray-600 dark:text-gray-300">Equipping young people with knowledge to engage in civic activities.</p>
                            </div>
                            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Advocacy Campaigns</h3>
                                <p className="mt-4 text-gray-600 dark:text-gray-300">Raising awareness on governance and equality issues.</p>
                            </div>
                            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">ICT Centers</h3>
                                <p className="mt-4 text-gray-600 dark:text-gray-300">Providing digital training to bridge the technological gap.</p>
                            </div>
                            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Community Engagement</h3>
                                <p className="mt-4 text-gray-600 dark:text-gray-300">Promoting dialogue and collaboration among diverse groups.</p>
                            </div>
                            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Youth Empowerment Programs</h3>
                                <p className="mt-4 text-gray-600 dark:text-gray-300">Fostering leadership and decision-making participation.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="py-16 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                        <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
                            Join Us in Strengthening Democracy
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                            Your support enables us to continue transforming lives and building democratic values.
                        </p>
                        <button className="mt-8 px-6 py-1.5 bg-primary text-white text-lg font-medium rounded-lg shadow-md hover:bg-blue-700 dark:hover:bg-blue-500 transition">
                            Get Involved
                        </button>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default OurProfile;
