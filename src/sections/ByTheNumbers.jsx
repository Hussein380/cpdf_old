import React, { useState, useEffect, useRef } from "react";
import CountUp from "react-countup";

const ByTheNumbers = () => {
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasAnimated(true);
                }
            },
            { threshold: 0.2 } // Adjusted threshold for better reliability on mobile
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    useEffect(() => {
        // Fallback: Ensure animation starts after a delay if the observer doesn't trigger
        const fallbackTimeout = setTimeout(() => {
            if (!hasAnimated) setHasAnimated(true);
        }, 3000); // Adjust delay as needed

        return () => clearTimeout(fallbackTimeout);
    }, [hasAnimated]);

    return (
        <section
            ref={sectionRef}
            className="relative bg-gradient-to-r from-blue-900 via-black to-gray-900 text-white py-16"
        >
            <div className="absolute inset-0">
                <div className="absolute w-full h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&auto=format&fit=crop&q=60')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-extrabold">
                        By the <span className="text-blue-400">Numbers</span>
                    </h2>
                    <p className="mt-4 text-gray-300 text-lg max-w-3xl mx-auto">
                        Key statistics showcasing the impact and achievements of CPDYF, illustrating how youth participation drives change in Kenya's political landscape.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Stat 1 */}
                    <div className="relative flex flex-col items-center text-center p-6 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-lg border border-gray-700">
                        <div className="text-6xl font-extrabold text-blue-400">
                            {hasAnimated ? <CountUp start={0} end={47} duration={2} /> : "0"}
                        </div>
                        <p className="mt-4 text-lg text-gray-300">
                            Counties Engaged in Outreach Forums
                        </p>
                        <div className="absolute top-0 left-0 w-full h-1 bg-blue-400 rounded-t-lg"></div>
                    </div>

                    {/* Stat 2 */}
                    <div className="relative flex flex-col items-center text-center p-6 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-lg border border-gray-700">
                        <div className="text-6xl font-extrabold text-teal-400">
                            {hasAnimated ? (
                                <CountUp start={0} end={4000} duration={2} separator="," />
                            ) : (
                                "0"
                            )}
                        </div>
                        <p className="mt-4 text-lg text-gray-300">
                            Youth Leaders Reached in Peace Forums
                        </p>
                        <div className="absolute top-0 left-0 w-full h-1 bg-teal-400 rounded-t-lg"></div>
                    </div>

                    {/* Stat 3 */}
                    <div className="relative flex flex-col items-center text-center p-6 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-lg border border-gray-700">
                        <div className="text-6xl font-extrabold text-purple-400">
                            {hasAnimated ? <CountUp start={0} end={394} duration={2} /> : "0"}
                        </div>
                        <p className="mt-4 text-lg text-gray-300">
                            Members of County Assemblies
                        </p>
                        <div className="absolute top-0 left-0 w-full h-1 bg-purple-400 rounded-t-lg"></div>
                    </div>

                    <div className="relative flex flex-col items-center text-center p-6 bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg shadow-lg border border-gray-700">
                        <div className="text-6xl font-extrabold text-yellow-400">
                            {hasAnimated ? <CountUp start={0} end={25} duration={2} /> : "0"}
                        </div>
                        <p className="mt-4 text-lg text-gray-300">
                            Youth Members of National Assembly
                        </p>
                        <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400 rounded-t-lg"></div>
                    </div>
                </div>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="flex justify-center">
                    <div className="relative w-80 h-80 md:w-96 md:h-96">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-teal-400 to-purple-500 rounded-full animate-pulse blur-xl"></div>
                        <div className="absolute inset-0 bg-black opacity-20 rounded-full mix-blend-multiply"></div>
                        <div className="absolute inset-0 text-center flex items-center justify-center">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-100">Youth Engagement</h3>
                                <p className="text-lg text-gray-300 mt-2">
                                    Visualizing the youth-driven political impact
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-3xl font-extrabold text-white">
                        A New Era of Youth Leadership
                    </h3>
                    <p className="mt-4 text-lg text-gray-300 leading-relaxed">
                        The youth are at the forefront of transforming Kenya's political sphere, and CPDYF has been pivotal in fostering this change. Our programs are designed to amplify youth participation, ensuring they are not only active voters but also decision-makers in the legislative and political processes.
                    </p>
                    <ul className="mt-6 space-y-4">
                        <li className="flex items-center">
                            <span className="flex-shrink-0 h-6 w-6 bg-blue-400 rounded-full flex items-center justify-center text-black font-bold">✓</span>
                            <span className="ml-3 text-gray-300">Creating platforms for cross-party collaboration</span>
                        </li>
                        <li className="flex items-center">
                            <span className="flex-shrink-0 h-6 w-6 bg-teal-400 rounded-full flex items-center justify-center text-black font-bold">✓</span>
                            <span className="ml-3 text-gray-300">Building leadership capacity in youth political leagues</span>
                        </li>
                        <li className="flex items-center">
                            <span className="flex-shrink-0 h-6 w-6 bg-purple-400 rounded-full flex items-center justify-center text-black font-bold">✓</span>
                            <span className="ml-3 text-gray-300">Promoting peaceful engagement and reconciliation</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default ByTheNumbers;
