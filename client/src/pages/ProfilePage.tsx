// seller profile and personal listings page

import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "../hooks/useRouter";
import { getSaasListings, deleteSaasListing } from "../api/saas";
import { updateUserProfile } from "../api/users";
import type { SaasListing } from "../types/saas";
import { SaasCard } from "../components/saas/SaasCard";
import { SaasFormModal } from "../components/saas/SaasFormModal";
import { SaasDetailModal } from "../components/saas/SaasDetailModal";
import { Modal } from "../components/common/Modal";
import { useToast } from "../hooks/useToast";
import { getInitials } from "../utils/format";
import { Plus, Shield, Settings } from "lucide-react";

export const ProfilePage: React.FC = () => {
    const {
        user,
        isAuthenticated,
        isLoading: authLoading,
        refreshUser,
    } = useAuth();
    const { navigate } = useRouter();
    const { showToast } = useToast();

    const [listings, setListings] = useState<SaasListing[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedListing, setSelectedListing] = useState<SaasListing | null>(
        null
    );
    const [editingListing, setEditingListing] = useState<SaasListing | null>(
        null
    );
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // profile settings modal state
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [editName, setEditName] = useState(() => user?.name || "");
    const [editEmail, setEditEmail] = useState(() => user?.email || "");
    const [editPassword, setEditPassword] = useState("");
    const [isSavingProfile, setIsSavingProfile] = useState(false);

    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            navigate("/auth");
        }
    }, [authLoading, isAuthenticated, navigate]);

    // load user listings
    useEffect(() => {
        let active = true;
        if (!isAuthenticated) return;

        getSaasListings()
            .then(data => {
                if (active) {
                    setListings(data.listings || []);
                }
            })
            .catch(() => {
                showToast("Failed to fetch listings", "error");
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [isAuthenticated, showToast]);

    // filter only listings owned by user (unless admin who sees/manages all)
    const myListings = listings.filter(item => {
        if (!user) return false;
        if (user.role === "admin") return true;
        return item.user_id === user.id || item.seller?.id === user.id;
    });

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

    const handleOpenSettings = () => {
        if (!user) return;
        setEditName(user.name);
        setEditEmail(user.email);
        setEditPassword("");
        setIsEditingProfile(true);
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setIsSavingProfile(true);
        try {
            const updatePayload: {
                name?: string;
                email?: string;
                password?: string;
            } = {
                name: editName.trim(),
                email: editEmail.trim(),
            };
            if (editPassword) {
                updatePayload.password = editPassword;
            }
            await updateUserProfile(user.id, updatePayload);
            await refreshUser();
            showToast("Profile updated successfully", "success");
            setIsEditingProfile(false);
            setEditPassword("");
        } catch (err: unknown) {
            const error = err as { message?: string };
            showToast(error.message || "Failed to update profile", "error");
        } finally {
            setIsSavingProfile(false);
        }
    };

    if (authLoading || !user) {
        return (
            <div className="p-gutter-xl text-center font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Loading profile...
            </div>
        );
    }

    return (
        <div className="flex flex-col">
            {/* seller profile header */}
            <section className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto px-gutter-xl py-section border-x border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
                    <div className="flex items-center gap-gutter-lg">
                        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary font-headline text-headline-sm shrink-0">
                            {getInitials(user.name)}
                        </span>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                                    {user.name}
                                </h1>
                                {user.role === "admin" && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container uppercase">
                                        <Shield className="w-3 h-3" /> Admin
                                    </span>
                                )}
                            </div>
                            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {user.email}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                        <button
                            type="button"
                            onClick={handleOpenSettings}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary font-label text-label-md transition-colors"
                        >
                            <Settings className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                            <span>Account Settings</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setEditingListing(null);
                                setIsCreateModalOpen(true);
                            }}
                            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-primary/50 dark:border-dark-primary/50 hover:opacity-90 transition-opacity font-label text-label-md"
                        >
                            <Plus className="w-4 h-4" />
                            <span>List a new SaaS</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* seller listings section */}
            <section className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <div className="max-w-[1200px] mx-auto border-x border-light-outline-variant dark:border-dark-outline-variant">
                    <div className="px-gutter-xl py-gutter-lg border-b border-light-outline-variant dark:border-dark-outline-variant flex items-baseline justify-between">
                        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                            {user.role === "admin"
                                ? "All Platform Listings (Admin Mode)"
                                : "Your listed SaaS"}
                        </h2>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            {myListings.length}{" "}
                            {myListings.length === 1 ? "listing" : "listings"}
                        </span>
                    </div>

                    {isLoading ? (
                        <div className="p-gutter-xl text-center font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Loading your listings...
                        </div>
                    ) : myListings.length === 0 ? (
                        <div className="p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                You haven't listed any SaaS yet.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingListing(null);
                                    setIsCreateModalOpen(true);
                                }}
                                className="px-4 py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg"
                            >
                                List your first SaaS
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-light-outline-variant dark:bg-dark-outline-variant items-stretch">
                            {myListings.map(listing => (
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

            {/* account settings modal dialog */}
            <Modal
                isOpen={isEditingProfile}
                onClose={() => setIsEditingProfile(false)}
                title="Account Settings"
            >
                <form
                    onSubmit={handleUpdateProfile}
                    className="flex flex-col gap-gutter-md"
                >
                    <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                            Full Name
                        </span>
                        <input
                            type="text"
                            value={editName}
                            onChange={e => setEditName(e.target.value)}
                            required
                            className="w-full px-3.5 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                        />
                    </label>

                    <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                            Email Address
                        </span>
                        <input
                            type="email"
                            value={editEmail}
                            onChange={e => setEditEmail(e.target.value)}
                            required
                            className="w-full px-3.5 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                        />
                    </label>

                    <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                            New Password (leave blank to keep current)
                        </span>
                        <input
                            type="password"
                            placeholder="Enter new password"
                            value={editPassword}
                            onChange={e => setEditPassword(e.target.value)}
                            className="w-full px-3.5 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
                        />
                    </label>

                    <div className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
                        <button
                            type="button"
                            onClick={() => setIsEditingProfile(false)}
                            className="px-4 py-2 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-md hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSavingProfile}
                            className="px-5 py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md hover:opacity-90 transition-opacity"
                        >
                            {isSavingProfile ? "Saving..." : "Save changes"}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* create and edit saas modal */}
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

            {/* single saas detail view modal */}
            <SaasDetailModal
                isOpen={!!selectedListing}
                listing={selectedListing}
                onClose={() => setSelectedListing(null)}
            />
        </div>
    );
};
