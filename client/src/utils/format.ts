// string and currency format utilities

// format currency into monthly revenue format
export const formatRevenue = (revenue: string | number): string => {
    const num = typeof revenue === "string" ? parseFloat(revenue) : revenue;
    if (isNaN(num)) return "$0/mo";

    return (
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
        }).format(num) + "/mo"
    );
};

// format date into short readable format
export const formatDate = (dateString?: string): string => {
    if (!dateString) return "";
    try {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
        }).format(date);
    } catch {
        return "";
    }
};

// get user initials from full name
export const getInitials = (name?: string): string => {
    if (!name) return "EB";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

// clean and ensure valid external url
export const formatExternalUrl = (url: string): string => {
    if (!url) return "#";
    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }
    return `https://${url}`;
};

// extract display hostname from url
export const formatDisplayUrl = (url: string): string => {
    if (!url) return "";
    try {
        const clean = url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
        return clean;
    } catch {
        return url;
    }
};
