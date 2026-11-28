// authentication page (login & signup tabs)

import React, { useState } from "react";
import { useRouter } from "../context/RouterContext";
import { LoginForm } from "../components/auth/LoginForm";
import { SignupForm } from "../components/auth/SignupForm";
import { Logo } from "../components/common/Logo";
import { ArrowLeft } from "lucide-react";

export const AuthPage: React.FC = () => {
    const { navigate } = useRouter();
    const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

    return (
        <div className="min-h-screen flex flex-col justify-between bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
            {/* minimal auth header */}
            <header className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto px-gutter-lg h-16 flex items-center justify-between border-x border-light-outline-variant dark:border-dark-outline-variant">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded"
                    >
                        <Logo size="md" />
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface inline-flex items-center gap-1.5 transition-colors duration-state-change"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to home</span>
                    </button>
                </div>
            </header>

            {/* centered auth card */}
            <main className="flex-1 flex items-center justify-center px-gutter-lg py-section">
                <div className="w-full max-w-md rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col gap-gutter-lg shadow-xl">
                    <div className="flex flex-col gap-gutter-xs text-center">
                        <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                            Welcome to exitbase
                        </h1>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Log in or create an account to list your SaaS.
                        </p>
                    </div>

                    {/* tab switcher: log in | sign up */}
                    <div
                        role="tablist"
                        aria-label="Authentication mode"
                        className="grid grid-cols-2 p-1 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "login"}
                            onClick={() => setActiveTab("login")}
                            className={`py-2 rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                                activeTab === "login"
                                    ? "bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-semibold"
                                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            }`}
                        >
                            Log in
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "signup"}
                            onClick={() => setActiveTab("signup")}
                            className={`py-2 rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                                activeTab === "signup"
                                    ? "bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-semibold"
                                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            }`}
                        >
                            Sign up
                        </button>
                    </div>

                    {/* tab panels */}
                    {activeTab === "login" ? (
                        <LoginForm onSuccess={() => navigate("/profile")} />
                    ) : (
                        <SignupForm onSuccess={() => navigate("/profile")} />
                    )}
                </div>
            </main>

            {/* minimal auth footer */}
            <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto px-gutter-lg py-gutter-md border-x border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        exitbase
                    </span>
                    <a
                        href="mailto:hello@exitbase.io"
                        className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                        hello@exitbase.io
                    </a>
                </div>
            </footer>
        </div>
    );
};
