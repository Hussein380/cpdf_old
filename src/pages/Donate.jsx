import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Donate = () => {
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const renderDonationForm = () => {
        switch (selectedMethod) {
            case "mpesa":
                return (
                    <form className="bg-white p-6 rounded-lg shadow-lg">
                        <div className="mb-6">
                            <label htmlFor="amount" className="block text-lg text-gray-800">
                                Donation Amount
                            </label>
                            <input
                                type="number"
                                id="amount"
                                placeholder="Enter amount"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="name" className="block text-lg text-gray-800">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                placeholder="Enter your full name"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="email" className="block text-lg text-gray-800">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email address"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="phone" className="block text-lg text-gray-800">
                                Phone Number
                            </label>
                            <input
                                type="text"
                                id="phone"
                                placeholder="Enter your phone number"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <button className="w-full px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-200">
                            Donate via M-Pesa
                        </button>
                    </form>
                );
            case "visa":
            case "mastercard":
                return (
                    <form className="bg-white p-6 rounded-lg shadow-lg">
                        <div className="mb-6">
                            <label htmlFor="amount" className="block text-lg text-gray-800">
                                Donation Amount
                            </label>
                            <input
                                type="number"
                                id="amount"
                                placeholder="Enter amount"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="name" className="block text-lg text-gray-800">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                placeholder="Enter your full name"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="email" className="block text-lg text-gray-800">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email address"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="card-number" className="block text-lg text-gray-800">
                                Card Number
                            </label>
                            <input
                                type="text"
                                id="card-number"
                                placeholder="Enter your card number"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200">
                            Donate via Visa/Mastercard
                        </button>
                    </form>
                );
            case "paypal":
                return (
                    <form className="bg-white p-6 rounded-lg shadow-lg">
                        <div className="mb-6">
                            <label htmlFor="amount" className="block text-lg text-gray-800">
                                Donation Amount
                            </label>
                            <input
                                type="number"
                                id="amount"
                                placeholder="Enter amount"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="name" className="block text-lg text-gray-800">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                placeholder="Enter your full name"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="email" className="block text-lg text-gray-800">
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email address"
                                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200">
                            Donate via PayPal
                        </button>
                    </form>
                );
            default:
                return null;
        }
    };

    return (
        <div>
            <Navbar />
            <section className="bg-white dark:bg-gray-900 dark:text-white text-black py-16 text-center">
                <h1 className="text-4xl font-bold">Make a Difference Today</h1>
                <p className="mt-4 text-xl">Your donation helps us empower communities and change lives</p>
            </section>

            <section className="py-16 bg-gray-100 dark:bg-gray-800 ">
                <div className="max-w-7xl mx-auto px-6 sm:px-8">
                    <h2 className="text-3xl font-semibold text-center text-gray-800 dark:text-white">
                        Choose Your Preferred Donation Method
                    </h2>
                    <p className="mt-4 text-center text-lg text-gray-600 dark:text-gray-300">
                        We offer multiple ways for you to contribute and support the cause.
                    </p>

                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                        {/* M-Pesa */}
                        <div
                            className="flex flex-col items-center bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
                            onClick={() => { setSelectedMethod("mpesa"); setShowModal(true); }}
                        >
                            <img
                                src="data:image/png;base64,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"
                                alt="M-Pesa"
                                className="h-32 w-auto"
                            />
                            <h3 className="mt-6 text-xl font-semibold dark:text-gray-300">M-Pesa</h3>
                            <p className="mt-4 text-gray-600 dark:text-gray-300 text-center">
                                Donate easily via M-Pesa. Simply use the paybill number and account to make your contribution.
                            </p>
                        </div>

                        {/* Visa/Mastercard */}
                        <div
                            className="flex flex-col items-center bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
                            onClick={() => { setSelectedMethod("visa"); setShowModal(true); }}
                        >
                            <img
                                src="data:image/jpeg;base64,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"
                                alt="Visa/Mastercard"
                                className="h-24 w-auto"
                            />
                            <h3 className="mt-6 text-xl font-semibold dark:text-white">Visa/Mastercard</h3>
                            <p className="mt-4 text-gray-600 dark:text-gray-300 text-center">
                                Securely donate via your Visa or Mastercard credit/debit card. Fast and easy.
                            </p>
                        </div>

                        {/* PayPal */}
                        <div
                            className="flex flex-col items-center bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300"
                            onClick={() => { setSelectedMethod("paypal"); setShowModal(true); }}
                        >
                            <img
                                src="data:image/png;base64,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"
                                alt="PayPal"
                                className="h-24 w-auto"
                            />
                            <h3 className="mt-6 text-xl font-semibold dark:text-white">PayPal</h3>
                            <p className="mt-4 text-gray-600 dark:text-gray-300 text-center">
                                Donate securely via PayPal. You can use your PayPal balance or any linked card.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal for Donation Form */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                    <div className="bg-white relative p-8 rounded-lg shadow-lg w-[90%] md:w-[40%] ">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-3 right-3 p-3 rounded-full bg-gray-100 font-bold text-black hover:text-2xl border"
                        >
                            X
                        </button>
                        {renderDonationForm()}
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Donate;
