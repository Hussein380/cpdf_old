import React, { useState, useEffect } from "react";
import { FaAngleDown, FaMoon } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { IoSunnySharp } from "react-icons/io5";
import { useTheme } from "../context/ThemeContext";
import logo from '../assets/logo-2.png'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { darkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleDropdown = (menu) => {
        setActiveDropdown((prev) => (prev === menu ? null : menu));
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen((prev) => !prev);
    };

    return (
        <nav
            className={`transition-all duration-300 sticky top-0 z-50 ${scrolled ? "bg-opacity-90 shadow-md" : "bg-opacity-100"
                } ${darkMode ? "bg-gray-900" : "bg-white"}`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-auto">
                    <div className="flex-shrink-0">
                        <a href="/" className={`text-xl font-bold ${darkMode ? "text-white" : "text-primary"}`}>
                            <img
                                src={logo}
                                className={`transition-all duration-300 ${scrolled ? "h-12" : "h-22"} -ml-4`}
                                alt="Logo"
                            />
                        </a>
                    </div>

                    <div className="hidden md:flex space-x-6 items-center">
                        <div className="relative">
                            <button
                                onClick={() => navigate('/')}
                                className={`flex items-center gap-2 hover:text-primary transition duration-200 ${darkMode ? "text-white" : "text-gray-800"
                                    }`}
                            >
                                Home
                            </button>
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => toggleDropdown("about")}
                                className={`flex items-center gap-2 hover:text-primary transition duration-200 ${darkMode ? "text-white" : "text-gray-800"
                                    }`}
                            >
                                About Us
                                <FaAngleDown className="mt-1" />
                            </button>
                            {activeDropdown === "about" && (
                                <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg">
                                    <a
                                        href="/about"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        About Us
                                    </a>
                                    <a
                                        href="/team"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        Our Team
                                    </a>
                                    <a
                                        href="/partners"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        Our Partners
                                    </a>
                                </div>
                            )}
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => toggleDropdown("work")}
                                className={`flex items-center gap-2 hover:text-primary transition duration-200 ${darkMode ? "text-white" : "text-gray-800"
                                    }`}
                            >
                                Programmes
                                <FaAngleDown className="mt-1" />
                            </button>
                            {activeDropdown === "work" && (
                                <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg">
                                    <a
                                        href="/who-we-are"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        Who We Are
                                    </a>
                                    <a
                                        href="/what-we-do"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        What We Do
                                    </a>
                                </div>
                            )}
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => toggleDropdown("media")}
                                className={`flex items-center gap-2 hover:text-primary transition duration-200 ${darkMode ? "text-white" : "text-gray-800"
                                    }`}
                            >
                                Media
                                <FaAngleDown className="mt-1" />
                            </button>
                            {activeDropdown === "media" && (
                                <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg">
                                    <a
                                        href="/gallery"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        Gallery
                                    </a>
                                    <a
                                        href="/our-profile"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        Our Profile
                                    </a>
                                    <a
                                        href="/news"
                                        className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        News
                                    </a>
                                </div>
                            )}
                        </div>

                        <a
                            href="/contact"
                            className={`hover:text-primary transition duration-200 ${darkMode ? "text-white" : "text-gray-800"
                                }`}
                        >
                            Contact Us
                        </a>

                        <button
                            onClick={toggleTheme}
                            className="text-gray-800 dark:text-gray-200 hover:text-primary transition duration-200"
                        >
                            {darkMode ? <IoSunnySharp size={20} /> : <FaMoon size={20} />}
                        </button>

                        <a
                            href="/donate"
                            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary transition duration-200"
                        >
                            Donate
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleTheme}
                            className="text-gray-800 mr-2 dark:text-gray-200 hover:text-primary transition duration-200"
                        >
                            {darkMode ? <IoSunnySharp size={20} /> : <FaMoon size={20} />}
                        </button>
                        <button
                            onClick={toggleMobileMenu}
                            className="text-gray-800 dark:text-gray-200 hover:text-primary focus:outline-none"
                        >
                            {mobileMenuOpen ? (
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16m-7 6h7"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {mobileMenuOpen && (
                <div
                    className={`md:hidden pb-6 bg-white rounded-b-md dark:bg-[#17BBAF] shadow-lg mobile-menu-transition ${mobileMenuOpen ? 'mobile-menu-open' : 'mobile-menu-closed'}`}
                >
                    <a
                        href="/"
                        className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        Home
                    </a>

                    <div className="">
                        <a
                            href="/about"
                            className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            About Us
                        </a>
                        <a
                            href="/team"
                            className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            Our Team
                        </a>
                        <a
                            href="/partners"
                            className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            Our Partners
                        </a>
                        <a
                            href="/who-we-are"
                            className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            Who We Are
                        </a>
                        <a
                            href="/what-we-do"
                            className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            What We Do
                        </a>
                    </div>

                    <a
                        href="/gallery"
                        className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        Gallery
                    </a>
                    <a
                        href="/contact"
                        className="block px-4 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        Contact Us
                    </a>
                    <a
                        href="/donate"
                        className="block mb-2 mx-4 px-4 py-2 bg-green-400 rounded-md text-white font-bold hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        Donate
                    </a>
                </div>
            )
            }
        </nav >
    );
};

export default Navbar;
