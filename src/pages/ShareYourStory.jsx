import React, { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ShareYourStory = () => {
    const [title, setTitle] = useState("");  // Added title state
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [story, setStory] = useState("");  // Renamed "body" to story
    const [media, setMedia] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Handle file upload change and convert to base64
    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        const fileReaders = files.map((file) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            return new Promise((resolve, reject) => {
                reader.onloadend = () => resolve(reader.result);
                reader.onerror = reject;
            });
        });

        Promise.all(fileReaders)
            .then((base64Files) => {
                setMedia(base64Files);  // Store files as base64
            })
            .catch(() => setError("Failed to upload files"));
    };

    // Handle story form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !name || !email || !story) {
            setError("All fields are required.");
            return;
        }

        setLoading(true);
        setError("");
        setSuccess("");

        const requestData = {
            title,
            name,
            email,
            body: story,
            // media: media || [],  // Ensure media is always an array
        };

        try {
            // Replace with actual API endpoint for story submission
            const response = await axios.post("https://cpd-api.onrender.com/api/stories", requestData, {
                headers: {
                    "Content-Type": "application/json",  // Set the request header to JSON
                },
            });

            setSuccess(response.data.message);
        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data.message);
            } else {
                setError("Failed to share your story. Please try again later.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <main className="bg-gray-50 min-h-screen">
                {/* Hero Section */}
                <section className="relative bg-gradient-to-r from-blue-600 to-teal-400 text-white py-24 px-6 text-center">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-6xl font-extrabold">Your Story Matters</h1>
                        <p className="mt-4 text-lg md:text-xl">Share your journey, inspire change, and make an impact. Every voice adds power to the community.</p>
                        <a
                            href="#submission"
                            className="inline-block mt-8 bg-white text-blue-600 font-semibold px-6 py-3 rounded-md shadow-lg hover:bg-gray-200 transition"
                        >
                            Start Sharing
                        </a>
                    </div>
                    <div className="absolute top-0 left-0 w-24 h-24 bg-white bg-opacity-20 rounded-full filter blur-lg -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-400 bg-opacity-30 rounded-full filter blur-lg translate-x-1/2 translate-y-1/2"></div>
                </section>

                {/* Story Sharing Section */}
                <section id="submission" className="py-16 bg-blue-50 px-6">
                    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center">Share Your Story</h2>
                        <p className="mt-4 text-gray-600 text-center">Fill out the form below to share your journey with us.</p>
                        {error && <div className="text-red-500 text-center">{error}</div>}
                        {success && <div className="text-green-500 text-center">{success}</div>}
                        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                            <div>
                                <label htmlFor="title" className="block text-gray-700 font-medium">Story Title</label>
                                <input
                                    type="text"
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Story Title"
                                    className="w-full mt-2 px-4 py-3 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="name" className="block text-gray-700 font-medium">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="John Doe"
                                    className="w-full mt-2 px-4 py-3 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-gray-700 font-medium">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="johndoe@example.com"
                                    className="w-full mt-2 px-4 py-3 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="story" className="block text-gray-700 font-medium">Your Story</label>
                                <textarea
                                    id="story"
                                    value={story}
                                    onChange={(e) => setStory(e.target.value)}
                                    rows="5"
                                    placeholder="Write your story here..."
                                    className="w-full mt-2 px-4 py-3 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                                ></textarea>
                            </div>

                            <div>
                                <label htmlFor="media" className="block text-gray-700 font-medium">Upload Photos or Videos</label>
                                <input
                                    type="file"
                                    id="media"
                                    onChange={handleFileChange}
                                    className="w-full mt-2 px-4 py-3 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    multiple
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full ${loading ? "bg-gray-400" : "bg-blue-600"} text-white py-3 px-6 rounded-md font-bold hover:bg-blue-700 transition`}
                            >
                                {loading ? "Submitting..." : "Submit Story"}
                            </button>
                        </form>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default ShareYourStory;
