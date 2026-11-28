// reusable exitbase logo component

import React from "react";
import iconImg from "../../assets/icon.png";

interface LogoProps {
    size?: "sm" | "md" | "lg";
    showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = "md", showText = true }) => {
    const iconSize =
        size === "sm" ? "w-6 h-6" : size === "lg" ? "w-8 h-8" : "w-7 h-7";
    const textSize =
        size === "sm"
            ? "text-title-md"
            : size === "lg"
              ? "text-headline-md"
              : "text-headline-sm";

    return (
        <span className="inline-flex items-center gap-2.5">
            <img
                src={iconImg}
                alt="exitbase"
                className={`${iconSize} rounded-sm object-contain select-none`}
            />
            {showText && (
                <span
                    className={`font-headline ${textSize} text-light-on-surface dark:text-dark-on-surface`}
                >
                    Exitbase
                </span>
            )}
        </span>
    );
};
