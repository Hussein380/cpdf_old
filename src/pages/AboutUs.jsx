import React from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const AboutUs = () => {
    return (
        <div className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-screen bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1482329833197-916d32bdae74?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3Jvd2RzfGVufDB8fDB8fHww')]">
                <div className="absolute inset-0 bg-black opacity-50 dark:bg-black dark:opacity-70"></div>
                <div className="relative z-10 flex items-center justify-center h-full text-center text-white">
                    <div>
                        <h1 className="text-5xl font-extrabold tracking-wide leading-tight mb-4">
                            Empowering Youth, Strengthening Democracy
                        </h1>
                        <p className="text-lg mb-6">
                            Join us in shaping a democratic and just future for all.
                        </p>
                        <a href="/join" className="bg-primary hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md transition duration-300">
                            Get Involved
                        </a>
                    </div>
                </div>
            </section>

            <section className="py-16 px-4 bg-white dark:bg-gray-800 dark:text-gray-100">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-semibold mb-8">Who We Are</h2>
                    <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                        The Cross Party Democracy Forum (CPDF) is a Kenyan-based NGO committed to promoting human rights, good governance, and inclusive civic engagement. Our mission is to empower young people to participate actively in civic engagements and decision-making processes for a better future.
                    </p>
                </div>
            </section>

            <section className="py-16 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-semibold mb-12">Our Mission & Vision</h2>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 dark:bg-gray-700">
                            <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
                            <p className="text-gray-700 dark:text-gray-300">
                                Empower young people to actively engage in civic participation and decision-making to create a democratic and just society.
                            </p>
                        </div>
                        <div className="p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 dark:bg-gray-700">
                            <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
                            <p className="text-gray-700 dark:text-gray-300">
                                Positively nourish the mindset of the youth to empower future generations for a democratic and inclusive world.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-primary text-white dark:bg-primary">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-semibold mb-8">Our Core Values</h2>
                    <ul className="text-lg space-y-4">
                        <li><strong>Transparency:</strong> Upholding openness in all activities.</li>
                        <li><strong>Accountability:</strong> Taking responsibility for all actions and decisions.</li>
                        <li><strong>Inclusivity:</strong> Ensuring every voice is heard, regardless of background.</li>
                        <li><strong>Rule of Law:</strong> Advocating for fairness and justice.</li>
                    </ul>
                </div>
            </section>

            <section className="py-16 bg-white dark:bg-gray-800">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-semibold mb-12">Programs & Activities</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Civic Education Workshops", desc: "Equipping young people with knowledge to engage in civic activities." },
                            { title: "Advocacy Campaigns", desc: "Raising awareness on governance and equality issues." },
                            { title: "ICT Centers", desc: "Providing digital training to bridge the technological gap." },
                            { title: "Community Engagement", desc: "Promoting dialogue and collaboration among diverse groups." },
                            { title: "Youth Empowerment Programs", desc: "Fostering leadership and participation in decision-making processes." }
                        ].map((activity, index) => (
                            <div key={index} className="p-6 bg-gray-50 rounded-lg shadow-lg hover:shadow-xl transition duration-300 dark:bg-gray-700">
                                <h3 className="text-xl font-bold text-primary mb-3">{activity.title}</h3>
                                <p className="text-gray-700 dark:text-gray-300">{activity.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-primary text-white dark:bg-primary">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-semibold mb-6">Join Us</h2>
                    <p className="text-lg mb-8">
                        Be part of our mission to empower youth and strengthen democracy across communities.
                    </p>
                    <a href="/membership" className="bg-white text-primary font-semibold py-2 px-6 rounded-md transition duration-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                        Become a Member
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default AboutUs;
