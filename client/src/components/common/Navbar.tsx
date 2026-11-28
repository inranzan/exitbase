// top navigation bar component

import React, { useState } from "react";
import { User, Moon, Sun, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { useRouter } from "../../context/RouterContext";
import { Logo } from "./Logo";

export const Navbar: React.FC = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const { currentRoute, navigate } = useRouter();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate("/");
    };

    return (
        <header className="sticky top-0 z-30 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div className="max-w-[1200px] mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-lg border-x border-light-outline-variant dark:border-dark-outline-variant">
                {/* logo and primary navigation */}
                <div className="flex items-center gap-gutter-xl">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded text-left"
                    >
                        <Logo size="md" />
                    </button>

                    <nav
                        aria-label="Primary"
                        className="hidden md:flex items-center gap-gutter-lg"
                    >
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            aria-current={
                                currentRoute === "/" ? "page" : undefined
                            }
                            className={`font-label text-label-lg transition-colors duration-state-change ${
                                currentRoute === "/"
                                    ? "text-light-primary dark:text-dark-primary font-semibold"
                                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            }`}
                        >
                            Home
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/saas")}
                            aria-current={
                                currentRoute === "/saas" ? "page" : undefined
                            }
                            className={`font-label text-label-lg transition-colors duration-state-change ${
                                currentRoute === "/saas"
                                    ? "text-light-primary dark:text-dark-primary font-semibold"
                                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            }`}
                        >
                            SaaS
                        </button>
                    </nav>
                </div>

                {/* right actions */}
                <div className="flex items-center gap-3">
                    {/* theme toggle button */}
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle dark mode"
                        className="p-2 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
                    >
                        {theme === "dark" ? (
                            <Sun className="w-4 h-4 text-warning" />
                        ) : (
                            <Moon className="w-4 h-4 text-light-primary" />
                        )}
                    </button>

                    {/* authentication actions */}
                    {isAuthenticated && user ? (
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => navigate("/profile")}
                                className="flex items-center gap-2 p-2 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors text-light-on-surface dark:text-dark-on-surface"
                            >
                                <User className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                                <span className="font-label text-label-md">
                                    {user.name}
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={handleLogout}
                                aria-label="Log out"
                                title="Log out"
                                className="p-2 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={() => navigate("/auth")}
                            className="px-4 py-1.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary font-label text-label-lg transition-colors duration-state-change"
                        >
                            Log in
                        </button>
                    )}

                    {/* mobile menu button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-light-on-surface dark:text-dark-on-surface"
                        aria-label="Toggle navigation menu"
                    >
                        {mobileMenuOpen ? (
                            <X className="w-5 h-5" />
                        ) : (
                            <Menu className="w-5 h-5" />
                        )}
                    </button>
                </div>
            </div>

            {/* mobile navigation drawer */}
            {mobileMenuOpen && (
                <div className="md:hidden border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low px-gutter-lg py-gutter-md flex flex-col gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            navigate("/");
                            setMobileMenuOpen(false);
                        }}
                        className={`text-left px-3 py-2 rounded font-label text-label-lg ${
                            currentRoute === "/"
                                ? "text-light-primary dark:text-dark-primary bg-light-surface-container dark:bg-dark-surface-container font-bold"
                                : "text-light-on-surface dark:text-dark-on-surface"
                        }`}
                    >
                        Home
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            navigate("/saas");
                            setMobileMenuOpen(false);
                        }}
                        className={`text-left px-3 py-2 rounded font-label text-label-lg ${
                            currentRoute === "/saas"
                                ? "text-light-primary dark:text-dark-primary bg-light-surface-container dark:bg-dark-surface-container font-bold"
                                : "text-light-on-surface dark:text-dark-on-surface"
                        }`}
                    >
                        SaaS Lists
                    </button>
                    {isAuthenticated && user && (
                        <button
                            type="button"
                            onClick={() => {
                                navigate("/profile");
                                setMobileMenuOpen(false);
                            }}
                            className={`text-left px-3 py-2 rounded font-label text-label-lg flex items-center gap-2 ${
                                currentRoute === "/profile"
                                    ? "text-light-primary dark:text-dark-primary bg-light-surface-container dark:bg-dark-surface-container font-bold"
                                    : "text-light-on-surface dark:text-dark-on-surface"
                            }`}
                        >
                            <User className="w-4 h-4 text-light-primary dark:text-dark-primary" />
                            <span>{user.name}</span>
                        </button>
                    )}
                </div>
            )}
        </header>
    );
};
