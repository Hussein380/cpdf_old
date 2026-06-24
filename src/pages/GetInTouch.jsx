import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GetInTouch = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("https://cpd-api.onrender.com/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    body: formData.message,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to submit the form. Please try again.");
            }

            const result = await response.json();
            console.log("Form Data Submitted Successfully:", result);
            setFormSubmitted(true);
        } catch (err) {
            console.error(err);
            setError(err.message || "An error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 dark:bg-gray-900">
            <Navbar />

            <header className="relative bg-white text-white py-16 dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold">
                        Get in <span className="text-yellow-400">Touch</span>
                    </h1>
                    <p className="mt-4 text-lg md:text-xl">
                        We would love to hear from you. Reach out with any questions or inquiries!
                    </p>
                </div>
            </header>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Contact Us</h2>
                        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto dark:text-gray-300">
                            Fill out the form below, and one of our team members will get back to you shortly.
                        </p>
                    </div>

                    <div className="mt-12 max-w-lg mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg dark:shadow-lg">
                        {formSubmitted ? (
                            <div className="text-center">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                                    Thank you for reaching out!
                                </h3>
                                <p className="text-gray-600 mt-4 dark:text-gray-400">
                                    We’ve received your message and will get back to you as soon as possible.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="space-y-6">
                                    {error && (
                                        <p className="text-red-500 text-center font-medium">
                                            {error}
                                        </p>
                                    )}

                                    <div>
                                        <label htmlFor="name" className="block text-start text-gray-700 font-medium dark:text-gray-300">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="mt-2 p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-purple-400"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-start text-gray-700 font-medium dark:text-gray-300">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="mt-2 p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-purple-400"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-start text-gray-700 font-medium dark:text-gray-300">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="mt-2 p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-purple-400"
                                            rows="4"
                                            required
                                        ></textarea>
                                    </div>

                                    <div>
                                        <button
                                            type="submit"
                                            className={`mt-6 w-full bg-primary text-white py-2 rounded-lg font-medium ${loading
                                                ? "opacity-50 cursor-not-allowed"
                                                : "hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                }`}
                                            disabled={loading}
                                        >
                                            {loading ? "Sending..." : "Send Message"}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            <section className="bg-gray-100 py-16 dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Our Contact Information</h2>
                        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto dark:text-gray-300">
                            You can also reach us through the following contact details:
                        </p>
                    </div>

                    <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3 text-center">
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">📧 Email</h3>
                            <p className="text-gray-600 mt-4 dark:text-gray-300">
                                info@cpdforum.org
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">📞 Phone</h3>
                            <p className="text-gray-600 mt-4 dark:text-gray-300">
                                +254 (0) 20 7858 980
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">📍 Address</h3>
                            <p className="text-gray-600 mt-4 dark:text-gray-300">
                                Ngong rd, Suite 203, Nairobi, Kenya
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white text-white py-16 dark:bg-gray-800 dark:border mb-4 rounded-md border-gray-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold">Let's Connect!</h2>
                    <p className="mt-4 text-lg max-w-2xl mx-auto">
                        We are excited to hear from you. If you have any questions or inquiries, don’t hesitate to reach out.
                    </p>
                    <a
                        href="mailto:info@cpdforum.org"
                        className="mt-6 inline-block bg-white text-purple-600 px-6 py-3 rounded-lg shadow-lg font-medium dark:bg-gray-600 dark:text-white dark:hover:bg-gray-700"
                    >
                        Email Us Directly
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default GetInTouch;
