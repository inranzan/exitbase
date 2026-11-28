// multi column footer component

import React from "react";
import { useRouter } from "../../context/RouterContext";
import { Logo } from "./Logo";

export const Footer: React.FC = () => {
    const { navigate } = useRouter();

    return (
        <footer className="bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="max-w-[1200px] mx-auto px-gutter-xl py-section border-x border-light-outline-variant dark:border-dark-outline-variant">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-xl">
                    <div className="col-span-2 md:col-span-1 flex flex-col gap-gutter-sm">
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="flex items-center gap-2 text-left"
                        >
                            <Logo size="sm" />
                        </button>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Exit space for saas applications and startups.
                        </p>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                        <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                            Marketplace
                        </h4>
                        <div className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            <button
                                type="button"
                                onClick={() => navigate("/saas")}
                                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            >
                                All SaaS
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate("/saas")}
                                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            >
                                List your startup
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                        <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                            Account
                        </h4>
                        <div className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            <button
                                type="button"
                                onClick={() => navigate("/auth")}
                                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            >
                                Log in
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate("/profile")}
                                className="text-left hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            >
                                Seller Profile
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                        <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                            Support
                        </h4>
                        <div className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            <a
                                href="mailto:hello@exitbase.io"
                                className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
                            >
                                hello@exitbase.io
                            </a>
                            <span className="font-mono text-mono-sm">
                                v1.0.0
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mt-section pt-gutter-lg border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        © {new Date().getFullYear()} exitbase. All rights
                        reserved.
                    </p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        BUILT FOR FOUNDERS
                    </p>
                </div>
            </div>
        </footer>
    );
};
