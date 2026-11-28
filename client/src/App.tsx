// main app layout and view routing

import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { RouterProvider, useRouter } from "./context/RouterContext";
import { Navbar } from "./components/common/Navbar";
import { Footer } from "./components/common/Footer";
import { HomePage } from "./pages/HomePage";
import { SaasListingsPage } from "./pages/SaasListingsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AuthPage } from "./pages/AuthPage";

const MainContent: React.FC = () => {
    const { currentRoute } = useRouter();

    // if auth page, render without standard app shell as in design
    if (currentRoute === "/auth") {
        return <AuthPage />;
    }

    return (
        <div className="min-h-screen flex flex-col justify-between bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
            <Navbar />
            <main className="flex-1">
                {currentRoute === "/" && <HomePage />}
                {(currentRoute === "/saas" || currentRoute === "/listings") && (
                    <SaasListingsPage />
                )}
                {currentRoute === "/profile" && <ProfilePage />}
            </main>
            <Footer />
        </div>
    );
};

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <ToastProvider>
                    <RouterProvider>
                        <MainContent />
                    </RouterProvider>
                </ToastProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
