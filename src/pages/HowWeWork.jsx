import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ke7 from "../assets/ke7.jpeg";
import ke8 from "../assets/ke8.jpeg";
import ke9 from "../assets/ke9.jpeg";
import ke10 from "../assets/ke10.jpeg";
import ke11 from "../assets/ke11.jpeg";
import ke12 from "../assets/ke12.jpeg";
import ke13 from "../assets/ke13.jpeg";
import ke14 from "../assets/ke14.jpeg";

const YouthDemocracyLeadership = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <section className="bg-white dark:bg-transparent py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Header */}
                        <div className="text-center">
                            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
                                Empowering <span className="text-primary">Youth</span> in Democracy and Leadership
                            </h1>
                            <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                                A collaborative journey to empower the next generation of leaders in democratic
                                processes and social change.
                            </p>
                        </div>

                        {/* Youth Empowerment Phases */}
                        <div className="mt-16 space-y-20">
                            {/* Phase 1: Awareness */}
                            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-10 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-semibold text-gray-800 dark:text-white ">🌍 Awareness</h2>
                                    <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                                        We begin by raising awareness about the importance of youth engagement in
                                        democracy. Through educational campaigns, workshops, and seminars, we foster
                                        understanding and commitment to democratic values.
                                    </p>
                                </div>
                                <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <img
                                        src={ke7}
                                        alt="Awareness phase"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
                                    />
                                    <img
                                        src={ke8}
                                        alt="Engagement"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Phase 2: Engagement */}
                            <div className="flex flex-col lg:flex-row-reverse items-center lg:items-start space-y-10 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-semibold text-gray-800 dark:text-white">💡 Engagement</h2>
                                    <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                                        We encourage youth to actively participate in decision-making processes, from
                                        local leadership to national policy discussions. Our initiatives aim to amplify
                                        young voices in the democratic process.
                                    </p>
                                </div>
                                <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <img
                                        src={ke9}
                                        alt="Youth engagement"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
                                    />
                                    <img
                                        src={ke10}
                                        alt="Youth leaders"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Phase 3: Leadership Development */}
                            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-10 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-semibold text-gray-800 dark:text-white ">🚀 Leadership Development</h2>
                                    <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                                        We invest in leadership development programs designed to equip youth with the skills,
                                        knowledge, and confidence needed to drive positive change and influence democratic
                                        processes within their communities.
                                    </p>
                                </div>
                                <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <img
                                        src={ke11}
                                        alt="Leadership development"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
                                    />
                                    <img
                                        src={ke12}
                                        alt="Leadership training"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
                                    />
                                </div>
                            </div>

                            {/* Phase 4: Advocacy and Impact */}
                            <div className="flex flex-col lg:flex-row-reverse items-center lg:items-start space-y-10 lg:space-y-0 lg:space-x-10">
                                <div className="lg:w-1/2">
                                    <h2 className="text-3xl font-semibold text-gray-800 dark:text-white ">🎓 Advocacy & Impact</h2>
                                    <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                                        We empower youth to take the lead in advocacy efforts, driving campaigns and
                                        initiatives that create lasting impact. By supporting young advocates, we foster
                                        change that aligns with democratic ideals.
                                    </p>
                                </div>
                                <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <img
                                        src={ke13}
                                        alt="Advocacy and impact"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
                                    />
                                    <img
                                        src={ke14}
                                        alt="Youth impact"
                                        className="rounded-lg shadow-md transition-transform transform hover:scale-105"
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

export default YouthDemocracyLeadership;
