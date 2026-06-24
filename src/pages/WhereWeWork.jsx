import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const WhereWeWork = () => {
    return (
        <div className="bg-gray-50">
            <Navbar />

            <header className="relative bg-gradient-to-r from-green-600 to-blue-400 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold">
                        Where We <span className="text-yellow-400">Work</span>
                    </h1>
                    <p className="mt-4 text-lg md:text-xl">
                        Empowering communities across Kenya to build a stronger democracy.
                    </p>
                </div>
            </header>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Impact Areas</h2>
                        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
                            From urban hubs to marginalized regions, we connect with diverse communities to empower youth and strengthen democratic values.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">🗳 Civic Education Workshops</h3>
                            <p className="text-gray-600">
                                Organizing workshops to educate youth about their rights and responsibilities in a democratic society.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">📣 Advocacy Campaigns</h3>
                            <p className="text-gray-600">
                                Leading initiatives to promote equality, good governance, and anti-tribalism policies at the community level.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">💻 ICT Centers</h3>
                            <p className="text-gray-600">
                                Providing digital skills and resources to bridge the technological gap in marginalized communities.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">🤝 Community Engagement</h3>
                            <p className="text-gray-600">
                                Fostering dialogue and collaboration among diverse groups to build inclusive communities.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">🌟 Youth Empowerment Programs</h3>
                            <p className="text-gray-600">
                                Equipping young leaders with tools and opportunities to participate in decision-making processes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Regional Achievements</h2>
                        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
                            Discover the transformative impact of our work across Kenya.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-12 lg:grid-cols-3">
                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <img
                                src="https://via.placeholder.com/300x200"
                                alt="Civic Education Workshop"
                                className="rounded-lg mb-4"
                            />
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Civic Education Workshops</h3>
                            <p className="text-gray-600">
                                Over 50 workshops conducted, empowering youth to actively participate in governance.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <img
                                src="https://via.placeholder.com/300x200"
                                alt="ICT Center"
                                className="rounded-lg mb-4"
                            />
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">ICT Centers</h3>
                            <p className="text-gray-600">
                                Established 5 centers to provide digital literacy and technological skills to marginalized youth.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                            <img
                                src="https://via.placeholder.com/300x200"
                                alt="Advocacy Campaign"
                                className="rounded-lg mb-4"
                            />
                            <h3 className="text-xl font-semibold text-gray-800 mb-4">Advocacy Campaigns</h3>
                            <p className="text-gray-600">
                                Successfully campaigned for anti-tribalism policies and promoted unity in diversity.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold">Join Us in Strengthening Democracy</h2>
                    <p className="mt-4 text-lg max-w-2xl mx-auto">
                        Together, we can empower youth and foster inclusive governance. Be part of the change today.
                    </p>
                    <a
                        href="/contact"
                        className="mt-6 inline-block bg-white text-green-600 px-6 py-3 rounded-lg shadow-lg font-medium hover:bg-gray-100"
                    >
                        Get Involved
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default WhereWeWork;
