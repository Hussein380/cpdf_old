import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import thomsonReutersLogo from '../assets/partners/thomson-reuters.png';
import adenauerLogo from '../assets/partners/adenauer.png';
import manifestoYetuLogo from '../assets/partners/manifesto-yetu.png';
import openGovernmentLogo from '../assets/partners/open-government.png';

const partnersList = [
    {
        name: "Thomson Reuters",
        logo: thomsonReutersLogo,
        description: "Supporting CPDF's communication and public awareness initiatives with global insights and credible media frameworks.",
    },
    {
        name: "Adenauer Kenya Network",
        logo: adenauerLogo,
        description: "Promoting democracy, rule of law, and social market economy through strategic collaboration.",
    },
    {
        name: "Manifesto Yetu",
        logo: manifestoYetuLogo,
        description: "A youth-led civic accountability movement strengthening young people's voices in governance and policy making.",
    },
    {
        name: "Open Government Partnership",
        logo: openGovernmentLogo,
        description: "A multilateral initiative working with CPDF to advance open, transparent, and accountable governance.",
    }
];

const Partners = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            
            {/* Header Section */}
            <section className="bg-[#003B69] text-white py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl font-bold mb-6">Our Partners</h1>
                    <p className="text-xl text-gray-200 leading-relaxed">
                        At the Cross Party Democracy Forum, we are proud to collaborate with a diverse range of global and local partners who share our commitment to human rights, good governance, and empowering the youth for a better democratic future.
                    </p>
                </div>
            </section>

            {/* Partners Logos */}
            <section className="py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Partners</h2>
                        <div className="w-24 h-1 bg-[#00C2A8] mx-auto rounded-full"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {partnersList.map((partner, index) => (
                            <div key={index} className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center group transform hover:-translate-y-1">
                                <div className="h-32 w-full flex items-center justify-center mb-8 p-4 bg-gray-50 rounded-xl group-hover:bg-blue-50/50 transition-colors duration-300">
                                    <img 
                                        src={partner.logo} 
                                        alt={partner.name} 
                                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" 
                                    />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{partner.name}</h3>
                                <p className="text-gray-600 leading-relaxed">{partner.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            <Footer />
        </div>
    );
};

export default Partners;
