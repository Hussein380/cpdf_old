import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import one from "../assets/5.jpeg";
import two from "../assets/8.jpeg";
import three from "../assets/13.jpeg";

const slides = [
    {
        title: "Empowering Kenya’s Youth",
        subtitle: "Bridging Generations with Collaborative Leadership",
        description: "Strengthen democracy by engaging and empowering Kenya's youth. Together, we create lasting change, foster peace, and promote progressive values.",
        highlight: "Collaborative Leadership",
        images: [one, two, three],
    },
    {
        title: "Uniting Voices Across Party Lines",
        subtitle: "Together for a Brighter Future",
        description: "Reconciliation and peace form the foundation for a brighter future. Join hands to empower youth leaders and foster lasting progress in Kenya.",
        highlight: "Brighter Future",
        images: [three, one, two],
    },
    {
        title: "Creating Sustainable Solutions",
        subtitle: "Innovation at the Heart of Progress",
        description: "By embracing innovation, we unlock opportunities for economic growth. Together, we ensure a sustainable future for every Kenyan.",
        highlight: "Innovation",
        images: [two, three, one],
    },
];

const HeroSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    const { title, subtitle, description, highlight, images } = slides[currentSlide];

    return (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0A192F]">
            {/* Background Image / Video Layer */}
            <div className="absolute inset-0 w-full h-full">
                {images.map((img, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
                            currentSlide === index ? "opacity-40" : "opacity-0"
                        }`}
                    >
                        <img 
                            src={img} 
                            alt={`Background ${index}`} 
                            className="w-full h-full object-cover object-center transform transition-transform duration-[6000ms] scale-105"
                            style={{ transform: currentSlide === index ? 'scale(1)' : 'scale(1.05)' }}
                        />
                    </div>
                ))}
                {/* Gradient Overlay for better readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#003B69]/90 to-[#001D3D]/70 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-transparent"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center gap-12 pt-20 pb-16">
                {/* Text Content */}
                <div className="lg:w-[55%] text-left space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                        <span className="w-2 h-2 rounded-full bg-[#00C2A8] animate-pulse"></span>
                        <span className="text-sm font-bold text-white uppercase tracking-wider">{title}</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight drop-shadow-lg transition-all duration-500">
                        {subtitle.split(highlight).map((part, index) =>
                            index === 1 ? (
                                <span key={index} className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C2A8] to-[#33E0CA] inline-block">
                                    {highlight}
                                </span>
                            ) : (
                                part
                            )
                        )}
                    </h1>
                    
                    <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl leading-relaxed drop-shadow-md transition-all duration-500 delay-100">
                        {description}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button onClick={() => navigate('/what-we-do')} className="px-8 py-4 bg-[#00C2A8] hover:bg-[#008C79] text-white font-bold rounded-lg shadow-[0_0_20px_rgba(0,194,168,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                            Discover Our Work
                        </button>
                        <button onClick={() => navigate('/about')} className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg backdrop-blur-md border border-white/30 transition-all duration-300 transform hover:-translate-y-1">
                            Learn More
                        </button>
                    </div>

                    {/* Slide Indicators */}
                    <div className="flex items-center gap-3 pt-12">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-1.5 transition-all duration-500 rounded-full ${
                                    currentSlide === index ? "w-10 bg-[#00C2A8]" : "w-4 bg-white/30 hover:bg-white/60"
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Floating Image Composition */}
                <div className="hidden lg:flex lg:w-[45%] relative justify-center items-center h-[500px]">
                    <div className="relative w-full max-w-md h-full">
                        {/* Main Glass Card */}
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl transform rotate-2 transition-all hover:rotate-0 duration-500 z-10 flex flex-col justify-between">
                            <div className="w-full h-48 rounded-xl overflow-hidden mb-4 relative shadow-inner">
                                <img src={images[0]} alt="Highlight" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                <div className="absolute bottom-4 left-4 text-white">
                                    <p className="text-xs font-bold bg-[#00C2A8] px-2 py-1 rounded inline-block mb-2 uppercase tracking-wide">Impact</p>
                                    <p className="font-semibold text-lg">{highlight}</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-3 w-3/4 bg-white/20 rounded-full"></div>
                                <div className="h-3 w-1/2 bg-white/20 rounded-full"></div>
                                <div className="flex gap-2 pt-4">
                                    <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/30"></div>
                                    <div className="w-10 h-10 rounded-full bg-[#00C2A8]/60 border-2 border-[#00C2A8] -ml-4 flex items-center justify-center text-xs font-bold text-white">+5</div>
                                </div>
                            </div>
                        </div>

                        {/* Background Floating Elements */}
                        <div className="absolute -top-10 -right-10 w-48 h-48 bg-gradient-to-br from-[#00C2A8] to-[#005494] rounded-full blur-3xl opacity-40 animate-pulse"></div>
                        <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-gradient-to-tr from-purple-500 to-[#0073C4] rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
