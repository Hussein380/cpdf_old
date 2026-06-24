import React, { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import LoginModal from "../components/LoginModal"; // Import Login Modal
import toast from "react-hot-toast";

const Tickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const response = await fetch("https://cpd-api.onrender.com/api/contact", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });

                if (response.status === 401) {
                    toast.error("Unauthorized, please login");
                    setIsLoginModalOpen(true);
                    throw new Error("Unauthorized");
                }

                const data = await response.json();
                setTickets(data);
            } catch (err) {
                setError("Failed to fetch tickets.");
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, []);

    // Handle successful login
    const handleLoginSuccess = () => {
        window.location.reload();
    };

    return (
        <DashboardLayout>
            <div className="w-full p-4">
                <h1 className="text-2xl font-bold mb-4">Submitted Tickets</h1>

                {/* Loading State */}
                {loading && <div>Loading...</div>}

                {/* Error State */}
                {error && <div className="text-red-500">{error}</div>}

                {/* Ticket Cards */}
                {!loading && !error && tickets.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {tickets.map((ticket, index) => (
                            <div
                                key={ticket.id}
                                className="bg-white shadow-md rounded-lg p-4 border border-gray-200"
                            >
                                <h3 className="font-semibold text-lg text-primary">
                                    Ticket #{index + 1}
                                </h3>
                                <p className="text-sm text-gray-600 mt-2">
                                    <span className="font-bold">Name:</span> {ticket.name || "N/A"}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-bold">Email:</span> {ticket.email}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-bold">Message:</span> {ticket.body}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-bold">Submitted On:</span>{" "}
                                    {new Date(ticket.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && tickets.length === 0 && (
                    <div>No tickets found.</div>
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

export default Tickets;
