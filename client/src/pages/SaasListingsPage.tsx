// saas listings directory page

import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "../hooks/useRouter";
import { getSaasListings, deleteSaasListing } from "../api/saas";
import type { SaasListing } from "../types/saas";
import { SaasCard } from "../components/saas/SaasCard";
import { SaasFormModal } from "../components/saas/SaasFormModal";
import { SaasDetailModal } from "../components/saas/SaasDetailModal";
import { useToast } from "../hooks/useToast";
import { Search, Plus } from "lucide-react";

export const SaasListingsPage: React.FC = () => {
    const { isAuthenticated } = useAuth();
    const { navigate } = useRouter();
    const { showToast } = useToast();

    const [listings, setListings] = useState<SaasListing[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [selectedListing, setSelectedListing] = useState<SaasListing | null>(
        null
    );
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingListing, setEditingListing] = useState<SaasListing | null>(
        null
    );

    // fetch all listings on mount
    useEffect(() => {
        let active = true;
        getSaasListings()
            .then(data => {
                if (active) {
                    setListings(data.listings || []);
                }
            })
            .catch(() => {
                showToast("Failed to load listings", "error");
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [showToast]);

    const handleCreateClick = () => {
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

    // filter listings by search query
    const filteredListings = listings.filter(item => {
        const query = searchQuery.toLowerCase();
        return (
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.url.toLowerCase().includes(query)
        );
    });

    return (
        <div className="flex flex-col">
            {/* page header */}
            <section className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto px-gutter-xl py-section border-x border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm">
                        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider">
                            DIRECTORY · {listings.length} STARTUPS
                        </span>
                        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                            All SaaS listings
                        </h1>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Browse every public SaaS business listed for direct
                            sale.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleCreateClick}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-primary/50 dark:border-dark-primary/50 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-opacity duration-state-change self-start sm:self-auto"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="font-label text-label-lg">
                            List your SaaS
                        </span>
                    </button>
                </div>
            </section>

            {/* search and filter toolbar */}
            <section className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
                <div className="max-w-[1200px] mx-auto px-gutter-xl py-3 border-x border-light-outline-variant dark:border-dark-outline-variant flex items-center">
                    <div className="relative w-full max-w-md">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-light-outline dark:text-dark-outline" />
                        <input
                            type="text"
                            placeholder="Search by name, description, or domain..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-3 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline font-body text-body-sm focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                        />
                    </div>
                </div>
            </section>

            {/* grid of saas cards */}
            <section className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto border-x border-light-outline-variant dark:border-dark-outline-variant">
                    {isLoading ? (
                        <div className="p-gutter-xl text-center font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Loading listings...
                        </div>
                    ) : filteredListings.length === 0 ? (
                        <div className="p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {searchQuery
                                    ? "No listings matched your search criteria."
                                    : "No SaaS listed yet."}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-light-outline-variant dark:bg-dark-outline-variant items-stretch">
                            {filteredListings.map(listing => (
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
