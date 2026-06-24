import React, { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import LoginModal from "../components/LoginModal"; // Import Login Modal

const StoryPage = () => {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStory, setSelectedStory] = useState(null);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    useEffect(() => {
        const fetchStories = async () => {
            try {
                const response = await fetch("https://cpd-api.onrender.com/api/stories", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });

                if (response.status === 401) {
                    setIsLoginModalOpen(true); // Open login modal on 401
                    throw new Error("Unauthorized");
                }

                const data = await response.json();
                setStories(data);
            } catch (err) {
                setError("Failed to fetch stories.");
            } finally {
                setLoading(false);
            }
        };

        fetchStories();
    }, []);

    const closeModal = () => {
        setSelectedStory(null);
    };

    // Handle successful login
    const handleLoginSuccess = () => {
        // Refresh the page or re-fetch stories after successful login
        window.location.reload();
    };

    return (
        <DashboardLayout>
            <div className="p-4">
                <h1 className="text-2xl font-bold mb-4">Stories</h1>

                {/* Loading State */}
                {loading && <div>Loading...</div>}

                {/* Error State */}
                {error && <div className="text-red-500">{error}</div>}

                {/* Stories Cards for Mobile */}
                {!loading && !error && stories.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {stories.map((story, index) => (
                            <div
                                key={story.id}
                                className="bg-white shadow-md rounded-lg p-4 border border-gray-200"
                            >
                                <h3 className="font-semibold text-lg text-primary mb-2">
                                    {story.title}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    <strong>Posted By:</strong> {story.name}
                                </p>
                                <p className="text-sm text-gray-600 mb-2">
                                    <strong>Email:</strong> {story.email}
                                </p>
                                <button
                                    onClick={() => setSelectedStory(story)}
                                    className="text-primary underline"
                                >
                                    View Details
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && stories.length === 0 && (
                    <div>No stories found.</div>
                )}

                {/* Modal for Story Details */}
                {selectedStory && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-lg p-6 relative">
                            <h2 className="text-xl font-bold mb-4">{selectedStory.title}</h2>
                            <p className="mb-2">
                                <strong>Posted By:</strong> {selectedStory.name} (
                                {selectedStory.email})
                            </p>
                            <p className="mb-2">
                                <strong>Story Body:</strong>
                            </p>
                            <p className="mb-4">{selectedStory.body}</p>
                            {selectedStory.image && (
                                <img
                                    src={selectedStory.image}
                                    alt={selectedStory.title}
                                    className="mb-4 w-full h-auto rounded"
                                />
                            )}
                            <button
                                onClick={closeModal}
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Login Modal */}
            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
                onLogin={handleLoginSuccess}
            />
        </DashboardLayout>
    );
};

export default StoryPage;
