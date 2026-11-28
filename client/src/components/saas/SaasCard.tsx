// saas listing card component

import React from "react";
import { ExternalLink, Edit2, Trash2, Mail } from "lucide-react";
import type { SaasListing } from "../../types/saas";
import {
    formatRevenue,
    formatDate,
    formatDisplayUrl,
    formatExternalUrl,
} from "../../utils/format";
import { useAuth } from "../../context/AuthContext";

interface SaasCardProps {
    listing: SaasListing;
    onEdit?: (listing: SaasListing) => void;
    onDelete?: (listing: SaasListing) => void;
    onSelect?: (listing: SaasListing) => void;
}

export const SaasCard: React.FC<SaasCardProps> = ({
    listing,
    onEdit,
    onDelete,
    onSelect,
}) => {
    const { user } = useAuth();

    // determine if current user owns this listing or is admin
    const isOwner =
        user && (user.id === listing.user_id || user.id === listing.seller?.id);
    const isAdmin = user && user.role === "admin";
    const canManage = isOwner || isAdmin;

    const sellerName = listing.seller?.name || "Verified Founder";
    const sellerEmail = listing.seller?.email || "";

    return (
        <article className="h-full bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors hover:bg-light-surface-container dark:hover:bg-dark-surface-container group border border-transparent hover:border-light-primary/30 dark:hover:border-dark-primary/30 rounded-sm">
            <div className="flex flex-col gap-gutter-sm">
                <header className="flex items-start justify-between gap-gutter-sm">
                    <div>
                        <h3
                            onClick={() => onSelect && onSelect(listing)}
                            className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors cursor-pointer"
                        >
                            {listing.name}
                        </h3>
                        <a
                            href={formatExternalUrl(listing.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:underline inline-flex items-center gap-1 mt-0.5"
                        >
                            <span>{formatDisplayUrl(listing.url)}</span>
                            <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                    <span className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary tabular-nums shrink-0 font-bold">
                        {formatRevenue(listing.revenue)}
                    </span>
                </header>

                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty line-clamp-3">
                    {listing.description}
                </p>
            </div>

            <footer className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        {sellerName}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {formatDate(listing.created_at)}
                    </span>
                </div>

                <div className="flex items-center justify-between gap-2 mt-1">
                    {sellerEmail ? (
                        <a
                            href={`mailto:${sellerEmail}?subject=Inquiry regarding ${encodeURIComponent(listing.name)} on exitbase`}
                            className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary inline-flex items-center gap-1.5 transition-colors"
                        >
                            <Mail className="w-3.5 h-3.5" />
                            <span className="truncate max-w-[200px]">
                                {sellerEmail}
                            </span>
                        </a>
                    ) : (
                        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Direct Acquisition
                        </span>
                    )}

                    {canManage && (
                        <div className="flex items-center gap-1.5 shrink-0">
                            {onEdit && (
                                <button
                                    type="button"
                                    onClick={() => onEdit(listing)}
                                    title="Edit listing"
                                    className="p-1 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
                                >
                                    <Edit2 className="w-3.5 h-3.5" />
                                </button>
                            )}
                            {onDelete && (
                                <button
                                    type="button"
                                    onClick={() => onDelete(listing)}
                                    title="Delete listing"
                                    className="p-1 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error transition-colors"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </footer>
        </article>
    );
};
