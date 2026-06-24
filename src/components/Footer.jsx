import React, { useState } from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import logo from '../assets/logo-2.png';
import { FaXTwitter } from 'react-icons/fa6';
import axios from 'axios';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Handle email input change
    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handleSubscription = async (e) => {
        e.preventDefault();
        if (!email) {
            setError('Please enter a valid email address.');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await axios.post('https://cpd-api.onrender.com/api/subscribers', { email });

            // Handle successful subscription
            setSuccess(response.data.message);
        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data.message);
            } else {
                setError('Failed to subscribe. Please try again later.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300 py-16">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                    <div>
                        <img src={logo} className="w-[32]" alt="" />
                        <>
                            <span className="text-primary dark:text-gray-100 font-semibold">
                                Strengthen democracy
                            </span>{' '}
                            by engaging and empowering Kenya's youth. Together, we create{' '}
                            <span className="text-green-500 font-semibold">lasting change</span>, foster{' '}
                            <span className="text-yellow-500 font-semibold">peace</span>, and promote{' '}
                            <span className="text-purple-500 font-semibold">progressive values</span>.
                        </>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-gray-700 dark:text-white mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="/"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/about"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/team"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    Our Team
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/who-we-are"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    Who we are
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-gray-700 dark:text-white mb-4">Resources</h4>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="/our-profile"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    Our Profile
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/news"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    News
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/terms"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    Terms of Service
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/privacy"
                                    className="text-gray-500 dark:text-gray-300 hover:text-gray-700 transition-all ease-in-out duration-300 transform hover:scale-105"
                                >
                                    Privacy Policy
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-gray-700 dark:text-white mb-4">Stay Connected</h4>
                        <p className="text-gray-500 dark:text-gray-300 mb-4">
                            Subscribe to our newsletter for the latest updates.
                        </p>
                        <form onSubmit={handleSubscription} className="flex space-x-4">
                            <input
                                type="email"
                                placeholder="Your email address"
                                value={email}
                                onChange={handleEmailChange}
                                className="w-full px-4 py-3 rounded-lg dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ease-in-out duration-300"
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-6 py-3 bg-primary text-gray-300 dark:text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 transition-all ease-in-out duration-300 transform hover:scale-105"
                            >
                                {loading ? 'Subscribing...' : 'Subscribe'}
                            </button>
                        </form>
                        {error && <p className="text-red-500 mt-2">{error}</p>}
                        {success && <p className="text-green-500 mt-2">{success}</p>}

                        <div className="mt-6 flex space-x-4">
                            <a
                                href="https://www.facebook.com/share/1AuqdaEGj1/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-600"
                                aria-label="Facebook"
                            >
                                <FaFacebook size={24} />
                            </a>
                            <a
                                href="https://x.com/cpdfkenya?t=7UywhxpgT5rdcBURrqchew&s=09"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 dark:text-blue-300 hover:text-blue-600 dark:hover:text-blue-500"
                                aria-label="Twitter"
                            >
                                <FaXTwitter size={24} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-pink-600 dark:text-pink-400 hover:text-pink-800 dark:hover:text-pink-600"
                                aria-label="Instagram"
                            >
                                <FaInstagram size={24} />
                            </a>
                            <a
                                href="https://www.linkedin.com/posts/cpdforum_winston-churchill-the-best-argument-against-activity-7273609646706155521-6mX8?utm_source=share&utm_medium=member_android"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-700 dark:text-blue-500 hover:text-blue-900 dark:hover:text-blue-700"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin size={24} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t flex flex-col md:flex-row gap-3 items-center justify-center border-gray-700 pt-6 text-center">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} CPDF. All Rights Reserved.
                    </p>
                    <p className="text-gray-400 text-sm">Designed and built by Lui</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;
