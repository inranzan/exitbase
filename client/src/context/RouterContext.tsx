// client side browser history router context

import React, { createContext, useEffect, useState } from "react";
export { useRouter } from "../hooks/useRouter";

export interface RouterContextType {
    currentRoute: string;
    navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterContextType | undefined>(
    undefined
);

// extract initial route and normalize any legacy hash route
const getInitialRoute = (): string => {
    if (typeof window === "undefined") return "/";
    if (window.location.hash.startsWith("#/")) {
        const cleanPath = window.location.hash.replace(/^#/, "");
        window.history.replaceState(null, "", cleanPath);
        return cleanPath;
    }
    return window.location.pathname || "/";
};

// extract path from window location
const getPathFromLocation = (): string => {
    return window.location.pathname || "/";
};

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [currentRoute, setCurrentRoute] = useState<string>(getInitialRoute);

    useEffect(() => {
        const handlePopState = () => {
            setCurrentRoute(getPathFromLocation());
            window.scrollTo({ top: 0, behavior: "smooth" });
        };

        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

    const navigate = (to: string) => {
        const cleanPath = to.startsWith("/") ? to : `/${to}`;
        if (cleanPath !== window.location.pathname) {
            window.history.pushState(null, "", cleanPath);
            setCurrentRoute(cleanPath);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <RouterContext.Provider value={{ currentRoute, navigate }}>
            {children}
        </RouterContext.Provider>
    );
};
