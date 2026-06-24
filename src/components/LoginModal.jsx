import React, { useState } from "react";

const LoginModal = ({ isOpen, onClose, onLogin }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("https://cpd-api.onrender.com/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            setLoading(false);

            if (response.ok) {
                localStorage.setItem("token", data.token);
                onLogin();
                onClose();
            } else {
                alert(data.message || "Login failed");
            }
        } catch (error) {
            setLoading(false);
            alert("Error logging in");
        }
    };

    return (
        isOpen && (
            <div className="fixed inset-0 bg-gray-800 bg-opacity-70 flex justify-center items-center z-50">
                <div className="bg-white p-8 rounded-lg shadow-lg w-96 max-w-lg">
                    <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">Sign In</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Enter your email"
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                type="password"
                                className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="Enter your password"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-200"
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="flex justify-center items-center space-x-2">
                                    <svg
                                        className="w-5 h-5 animate-spin"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <circle className="opacity-25" cx="12" cy="12" r="10" />
                                        <path
                                            className="opacity-75"
                                            d="M4 12a8 8 0 1 1 8 8 8 8 0 0 1-8-8z"
                                        />
                                    </svg>
                                    <span>Logging in...</span>
                                </div>
                            ) : (
                                "Login"
                            )}
                        </button>
                    </form>

                    <button
                        onClick={onClose}
                        className="mt-4 w-full text-gray-600 hover:text-gray-800 text-sm text-center"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        )
    );
};

export default LoginModal;
