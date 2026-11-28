// home page component

import React, { useEffect, useState } from "react";
import { useRouter } from "../hooks/useRouter";
import { useAuth } from "../hooks/useAuth";
import { getSaasListings, deleteSaasListing } from "../api/saas";
import type { SaasListing } from "../types/saas";
import { SaasCard } from "../components/saas/SaasCard";
import { SaasFormModal } from "../components/saas/SaasFormModal";
import { SaasDetailModal } from "../components/saas/SaasDetailModal";
import { useToast } from "../hooks/useToast";
import { ArrowRight } from "lucide-react";
import heroImg from "../assets/icon.png";

export const HomePage: React.FC = () => {
    const { navigate } = useRouter();
    const { isAuthenticated } = useAuth();
    const { showToast } = useToast();

    const [listings, setListings] = useState<SaasListing[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedListing, setSelectedListing] = useState<SaasListing | null>(
        null
    );
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingListing, setEditingListing] = useState<SaasListing | null>(
        null
    );

    // fetch live listings from backend on mount
    useEffect(() => {
        let active = true;
        getSaasListings()
            .then(data => {
                if (active) {
                    setListings(data.listings || []);
                }
            })
            .catch(() => {
                // handle error
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    const handleListClick = () => {
        if (!isAuthenticated) {
            navigate("/auth");
            return;
        }
        setEditingListing(null);
        setIsCreateModalOpen(true);
    };

    const handleDelete = async (listing: SaasListing) => {
        if (!window.confirm(`Are you sure you want to delete ${listing.name}?`))
            return;
        try {
            await deleteSaasListing(listing.id);
            showToast("Listing deleted successfully", "success");
            setListings(prev => prev.filter(item => item.id !== listing.id));
        } catch {
            showToast("Failed to delete listing", "error");
        }
    };

    return (
        <div className="flex flex-col">
            {/* hero section */}
            <section className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto border-x border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 lg:grid-cols-12">
                    {/* left hero column */}
                    <div className="lg:col-span-7 p-gutter-xl lg:py-section lg:px-gutter-xl flex flex-col justify-center gap-gutter-lg border-b lg:border-b-0 lg:border-r border-light-outline-variant dark:border-dark-outline-variant">
                        <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                            List and sell your SaaS.
                        </h1>

                        <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                            A simple public board to show your SaaS and connect
                            with buyers directly. Zero broker back-and-forth.
                        </p>

                        <div className="flex flex-wrap items-center gap-gutter-md">
                            <button
                                type="button"
                                onClick={handleListClick}
                                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-primary dark:border-dark-primary shadow-sm hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change"
                            >
                                <span className="font-label text-label-lg">
                                    List your SaaS
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/saas")}
                                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change"
                            >
                                <span className="font-label text-label-lg">
                                    Browse SaaS
                                </span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* right hero image */}
                    <div className="lg:col-span-5 p-gutter-xl flex items-center justify-center bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-light-primary/10 to-transparent dark:from-dark-primary/15 pointer-events-none" />
                        <img
                            src={heroImg}
                            alt="Exitbase SaaS marketplace"
                            className="relative z-10 w-full max-w-[320px] sm:max-w-[380px] h-auto object-contain drop-shadow-xl select-none"
                        />
                    </div>
                </div>
            </section>

            {/* public listings section */}
            <section
                id="listings"
                className="border-b border-light-outline-variant dark:border-dark-outline-variant"
            >
                <div className="max-w-[1200px] mx-auto border-x border-light-outline-variant dark:border-dark-outline-variant">
                    <div className="px-gutter-xl py-section text-center border-b border-light-outline-variant dark:border-dark-outline-variant">
                        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                            Public SaaS listings
                        </h2>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-gutter-sm">
                            Direct startups listed by founders.
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="p-gutter-xl text-center font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Loading listings...
                        </div>
                    ) : listings.length === 0 ? (
                        <div className="p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                No SaaS listings found yet. Be the first to list
                                one!
                            </p>
                            <button
                                type="button"
                                onClick={handleListClick}
                                className="px-4 py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg"
                            >
                                List your SaaS
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-light-outline-variant dark:bg-dark-outline-variant items-stretch">
                            {listings.slice(0, 6).map(listing => (
                                <SaasCard
                                    key={listing.id}
                                    listing={listing}
                                    onSelect={setSelectedListing}
                                    onEdit={item => {
                                        setEditingListing(item);
                                        setIsCreateModalOpen(true);
                                    }}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )}

                    {listings.length > 6 && (
                        <div className="p-gutter-lg text-center border-t border-light-outline-variant dark:border-dark-outline-variant">
                            <button
                                type="button"
                                onClick={() => navigate("/saas")}
                                className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
                            >
                                View all {listings.length} SaaS listings →
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* founder reviews section */}
            <section className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto px-gutter-xl py-section border-x border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
                        <div>
                            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                                Loved by founders
                            </h2>
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-gutter-xs">
                                Hear from makers who listed and sold on
                                exitbase.
                            </p>
                        </div>

                        <div className="flex items-center gap-gutter-xl">
                            <div>
                                <span className="block font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                                    {listings.length > 0
                                        ? `${listings.length}+`
                                        : "140+"}
                                </span>
                                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                    SaaS listed
                                </span>
                            </div>
                            <div>
                                <span className="block font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                                    $4.2M+
                                </span>
                                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                    Direct deals
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                        <article className="h-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                                "Listed my micro-SaaS on Monday morning and had
                                three serious buyer emails in my inbox by
                                Wednesday. Zero broker back-and-forth."
                            </p>
                            <div>
                                <span className="block font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                                    Maya Lin
                                </span>
                                <span className="block font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                    Sold InvoiceSnap
                                </span>
                            </div>
                        </article>

                        <article className="h-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                                "Everything is right there on one card—name,
                                URL, revenue, and the founder's email. Bought
                                our second B2B tool in two weeks."
                            </p>
                            <div>
                                <span className="block font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                                    Daniel Cho
                                </span>
                                <span className="block font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                    Acquired MailPulse
                                </span>
                            </div>
                        </article>

                        <article className="h-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                                "Cleanest SaaS listing board on the web. No
                                noisy dashboards or hidden gates—just real
                                products and direct conversations."
                            </p>
                            <div>
                                <span className="block font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                                    Samir Patel
                                </span>
                                <span className="block font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                    Founder, CronWatch
                                </span>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* modals */}
            <SaasFormModal
                isOpen={isCreateModalOpen}
                onClose={() => {
                    setIsCreateModalOpen(false);
                    setEditingListing(null);
                }}
                editingListing={editingListing}
                onSuccess={savedItem => {
                    if (editingListing) {
                        setListings(prev =>
                            prev.map(item =>
                                item.id === savedItem.id ? savedItem : item
                            )
                        );
                    } else {
                        setListings(prev => [savedItem, ...prev]);
                    }
                }}
            />

            <SaasDetailModal
                isOpen={!!selectedListing}
                listing={selectedListing}
                onClose={() => setSelectedListing(null)}
            />
        </div>
    );
};
