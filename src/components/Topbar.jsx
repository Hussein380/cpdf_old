import React from "react";

const Topbar = () => {

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.reload();  
    };

    return (
        <div className="w-full bg-white shadow-md p-4 flex justify-between items-center">
            <div className="hidden md:block text-lg font-bold">Welcome Back!</div>
            <div className="flex items-center gap-4">
                <input
                    type="text"
                    placeholder="Search..."
                    className="border px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                />
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition duration-200"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Topbar;
