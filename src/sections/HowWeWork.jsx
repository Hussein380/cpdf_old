import React from "react";
import { useNavigate } from "react-router-dom";
import ke1 from "../assets/90.jpeg";
import ke2 from "../assets/91.jpeg";
import ke3 from "../assets/93.jpeg";
import ke4 from "../assets/94.jpeg";
import ke5 from "../assets/95.jpeg";
import ke6 from "../assets/95.jpeg";
import ke7 from "../assets/96.jpeg";

const HowWeWork = () => {
    const navigate = useNavigate();
    return (
        <section className="bg-white py-24 relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#00C2A8]/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#005494]/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <span className="inline-block py-1 px-3 rounded-full bg-[#00C2A8]/10 text-[#008C79] text-sm font-bold tracking-wider uppercase mb-4">Our Process</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                        How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#005494] to-[#00C2A8]">Work</span>
                    </h2>
                    <p className="mt-6 text-gray-600 text-lg md:text-xl max-w-2xl mx-auto font-light">
                        Empowering the youth of Kenya to actively participate in politics, lead with integrity, and transform society.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Side: Steps Timeline */}
                    <div className="space-y-12">
                        {/* Step 1 */}
                        <div className="group flex items-start space-x-6 p-6 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100">
                            <div className="flex-shrink-0">
                                <div className="h-16 w-16 flex items-center justify-center bg-gradient-to-br from-[#005494] to-[#0073C4] text-white rounded-2xl shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform duration-300">
                                    <span className="text-2xl font-black">1</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#005494] transition-colors duration-300 mb-2">
                                    Promote Youth Participation
                                </h3>
                                <p className="text-gray-600 leading-relaxed font-light">
                                    We provide platforms for youth across all political parties to engage in meaningful dialogues, ensuring their voices shape Kenya's political future.
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="group flex items-start space-x-6 p-6 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100">
                            <div className="flex-shrink-0">
                                <div className="h-16 w-16 flex items-center justify-center bg-gradient-to-br from-[#00C2A8] to-[#33E0CA] text-white rounded-2xl shadow-lg transform rotate-6 group-hover:rotate-0 transition-transform duration-300">
                                    <span className="text-2xl font-black">2</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#00C2A8] transition-colors duration-300 mb-2">
                                    Build Capacity
                                </h3>
                                <p className="text-gray-600 leading-relaxed font-light">
                                    Through leadership training, mentorship programs, and technical working sessions, we empower young leaders with the skills needed to drive change.
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="group flex items-start space-x-6 p-6 rounded-2xl transition-all duration-300 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100">
                            <div className="flex-shrink-0">
                                <div className="h-16 w-16 flex items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-500 text-white rounded-2xl shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform duration-300">
                                    <span className="text-2xl font-black">3</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300 mb-2">
                                    Drive Policy Change
                                </h3>
                                <p className="text-gray-600 leading-relaxed font-light">
                                    By engaging youth leaders in legislative and policy-making processes, we ensure youth issues are central to Kenya's national and county agendas.
                                </p>
                            </div>
                        </div>
                        
                        <div className="pt-6 pl-6">
                            <button 
                                onClick={() => navigate('/how-we-work')} 
                                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#003B69] hover:bg-[#001D3D] text-white font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                            >
                                Learn More About Our Approach
                                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Right Side: Modern Staggered Image Grid */}
                    <div className="relative h-[600px] w-full hidden md:block">
                        <div className="absolute top-0 right-0 w-[60%] h-[55%] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 z-10">
                            <img src={ke1} alt="Youth Dialogue" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#003B69]/80 to-transparent flex items-end p-6">
                                <p className="text-white font-bold text-lg">Youth Dialogue</p>
                            </div>
                        </div>
                        
                        <div className="absolute bottom-10 left-0 w-[55%] h-[45%] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 z-20">
                            <img src={ke2} alt="Leadership Training" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#00C2A8]/80 to-transparent flex items-end p-6">
                                <p className="text-white font-bold text-lg">Leadership Training</p>
                            </div>
                        </div>
                        
                        <div className="absolute bottom-0 right-[10%] w-[40%] h-[40%] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 z-30 ring-4 ring-white">
                            <img src={ke7} alt="Policy Discussions" className="w-full h-full object-cover" />
                        </div>
                        
                        {/* Decorative floating dots */}
                        <div className="absolute top-[50%] left-[30%] w-24 h-24 bg-[radial-gradient(circle,#00C2A8_2px,transparent_2px)] bg-[length:12px_12px] opacity-30 -z-10"></div>
                        <div className="absolute bottom-[20%] right-[-5%] w-32 h-32 bg-[radial-gradient(circle,#005494_2px,transparent_2px)] bg-[length:16px_16px] opacity-20 -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowWeWork;
