import { NavLink } from "react-router-dom";
import { HomeIcon, UsersIcon, DocumentTextIcon, TicketIcon, MailIcon } from "@heroicons/react/outline";

const Sidebar = () => {
    const menuItems = [
        { name: "Dashboard", path: "/", icon: <HomeIcon className="w-5 h-5" /> },
        { name: "Subscribers", path: "/subscribers", icon: <UsersIcon className="w-5 h-5" /> },
        { name: "Stories", path: "/stories", icon: <DocumentTextIcon className="w-5 h-5" /> },
        { name: "Tickets", path: "/tickets", icon: <TicketIcon className="w-5 h-5" /> },
        { name: "Newsletter", path: "/newsletter", icon: <MailIcon className="w-5 h-5" /> }, // New menu item
    ];

    return (
        <>
            {/* Sidebar for larger screens */}
            <div className="hidden md:flex h-screen bg-primary text-light flex-col p-4">
                <h1 className="text-xl font-bold mb-6 text-secondary">CPDForum</h1>
                <nav className="flex flex-col gap-4">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-2 rounded-md ${isActive ? "bg-secondary text-dark" : "hover:bg-dark"}`
                            }
                        >
                            {item.icon}
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Bottom navigation for mobile screens */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-primary text-light flex justify-around p-2 shadow-lg">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex flex-col items-center gap-1 text-sm ${isActive ? "text-secondary" : "hover:text-secondary"}`
                        }
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </div>
        </>
    );
};

export default Sidebar;
