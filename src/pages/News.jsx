import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const News = () => {
    const newsArticles = [
        {
            id: 1,
            title: "NGO Partners with Local Communities to Launch New Initiative",
            description:
                "Our latest project aims to provide clean water to over 10,000 households in rural areas.",
            date: "December 15, 2024",
            image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
        },
        {
            id: 2,
            title: "Celebrating 15 Years of Impact: Highlights from Our Journey",
            description:
                "Join us as we reflect on 15 years of progress, challenges, and victories.",
            date: "December 1, 2024",
            image: "https://images.unsplash.com/photo-1527515637462-d9157787986e",
        },
        {
            id: 3,
            title: "Global Conference on Education: Insights and Outcomes",
            description:
                "Key takeaways from the 2024 Global Education Summit hosted by our NGO.",
            date: "November 20, 2024",
            image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7",
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <Navbar />
            <main className="flex-grow">
                {/* Hero Section */}
                <section className="relative py-16 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-5xl font-extrabold text-gray-900 dark:text-gray-100">
                                Latest <span className="text-blue-600 dark:text-blue-400">News</span>
                            </h1>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                                Stay updated with our latest stories, achievements, and events as we work toward positive change.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Featured News Section */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                            Featured Stories
                        </h2>
                        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {newsArticles.map((article) => (
                                <div
                                    key={article.id}
                                    className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                                >
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                                            {article.title}
                                        </h3>
                                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                                            {article.description}
                                        </p>
                                        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                                            {article.date}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Recent Updates Section */}
                <section className="py-16 bg-gray-50 dark:bg-gray-800">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                            Recent Updates
                        </h2>
                        <ul className="mt-8 space-y-6">
                            {newsArticles.map((article) => (
                                <li
                                    key={article.id}
                                    className="flex items-start space-x-4 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg p-4 transition"
                                >
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                                    />
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                                            {article.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300">
                                            {article.description}
                                        </p>
                                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                            {article.date}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Call to Action Section */}
                <section className="py-16 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                        <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
                            Stay Connected
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                            Subscribe to our newsletter to get the latest updates and insights delivered directly to your inbox.
                        </p>
                        <div className="mt-8">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-3 w-64 rounded-l-lg border dark:border-gray-700 focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
                            />
                            <button className="px-6 py-3 bg-blue-600 text-white rounded-r-lg shadow-md hover:bg-blue-700 dark:hover:bg-blue-500 transition">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default News;
