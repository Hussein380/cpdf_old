import React, { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import LoginModal from "../components/LoginModal";  // Import the modal component
import toast from "react-hot-toast";

const SubscriberPage = () => {
    const [subscribers, setSubscribers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    // Fetch subscribers from the API
    useEffect(() => {
        const fetchSubscribers = async () => {
            try {
                const response = await fetch("https://cpd-api.onrender.com/api/subscribers", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });

                if (response.status === 401) {
                    setIsLoginModalOpen(true);
                    toast.error("Unauthorized, please login");
                    throw new Error("Unauthorized");
                }

                const data = await response.json();
                setSubscribers(data);
            } catch (err) {
                setError("Failed to fetch subscribers.");
            } finally {
                setLoading(false);
            }
        };

        fetchSubscribers();
    }, []);

    // Handle successful login
    const handleLoginSuccess = () => {
        // Refresh the page or re-fetch subscribers after successful login
        window.location.reload();
    };

    return (
        <DashboardLayout>
            <div className="w-full p-4">
                <h1 className="text-2xl font-bold mb-4">Subscribers</h1>

                {/* Loading State */}
                {loading && <div>Loading...</div>}

                {/* Error State */}
                {error && <div className="text-red-500">{error}</div>}

                {/* Subscriber Cards for Mobile */}
                {!loading && !error && subscribers.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {subscribers.map((subscriber, index) => (
                            <div
                                key={subscriber.id}
                                className="bg-white shadow-md rounded-lg p-4 border border-gray-200"
                            >
                                <h3 className="font-semibold text-lg text-primary">
                                    Subscriber #{index + 1}
                                </h3>
                                <p className="text-sm text-gray-600 mt-2">
                                    <span className="font-bold">Name:</span>{" "}
                                    {subscriber.name || "N/A"}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-bold">Email:</span> {subscriber.email}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-bold">Subscribed On:</span>{" "}
                                    {new Date(subscriber.subscribedAt).toLocaleDateString()}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && subscribers.length === 0 && (
                    <div>No subscribers found.</div>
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

export default SubscriberPage;
