// src/layouts/DashboardLayout.jsx
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const DashboardLayout = ({ children }) => {
    return (
        <div className="w-full flex -mx-[5%]">
            <Sidebar />
            <div className="flex flex-col w-full">
                <Topbar />
                <main className="md:p-6 bg-light min-h-screen">{children}</main>
            </div>
        </div>
    );
};

export default DashboardLayout;
