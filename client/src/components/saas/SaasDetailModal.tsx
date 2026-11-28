// saas single listing detail modal

import React from "react";
import { Modal } from "../common/Modal";
import type { SaasListing } from "../../types/saas";
import {
    formatRevenue,
    formatDate,
    formatExternalUrl,
    formatDisplayUrl,
} from "../../utils/format";
import { ExternalLink, Mail, Calendar, DollarSign, User } from "lucide-react";

interface SaasDetailModalProps {
    listing: SaasListing | null;
    isOpen: boolean;
    onClose: () => void;
}

export const SaasDetailModal: React.FC<SaasDetailModalProps> = ({
    listing,
    isOpen,
    onClose,
}) => {
    if (!listing) return null;

    const sellerName = listing.seller?.name || "Verified Founder";
    const sellerEmail = listing.seller?.email || "";

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={listing.name}>
            <div className="flex flex-col gap-gutter-lg">
                <div className="flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                    <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-light-secondary dark:text-dark-secondary" />
                        <div>
                            <span className="block font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                Monthly Revenue
                            </span>
                            <span className="font-mono text-mono-lg text-light-secondary dark:text-dark-secondary font-bold">
                                {formatRevenue(listing.revenue)}
                            </span>
                        </div>
                    </div>

                    <a
                        href={formatExternalUrl(listing.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary font-mono text-mono-sm hover:underline"
                    >
                        <span>Visit {formatDisplayUrl(listing.url)}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                </div>

                <div className="flex flex-col gap-2">
                    <h4 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                        About the Startup
                    </h4>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface leading-relaxed">
                        {listing.description}
                    </p>
                </div>

                <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex items-center gap-2.5">
                        <User className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                        <div>
                            <span className="block font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                Listed by
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface font-medium">
                                {sellerName}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Calendar className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                        <div>
                            <span className="block font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                Date Listed
                            </span>
                            <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                                {formatDate(listing.created_at)}
                            </span>
                        </div>
                    </div>
                </div>

                {sellerEmail && (
                    <div className="mt-gutter-xs">
                        <a
                            href={`mailto:${sellerEmail}?subject=Inquiry regarding acquisition of ${encodeURIComponent(listing.name)}`}
                            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-primary/50 dark:border-dark-primary/50 font-label text-label-lg hover:opacity-90 transition-opacity"
                        >
                            <Mail className="w-4 h-4" />
                            <span>Contact Seller directly</span>
                        </a>
                    </div>
                )}
            </div>
        </Modal>
    );
};
