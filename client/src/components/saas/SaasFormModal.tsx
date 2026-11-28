// saas create and edit modal form

import React, { useState } from "react";
import { Modal } from "../common/Modal";
import type { SaasListing } from "../../types/saas";
import { createSaasListing, updateSaasListing } from "../../api/saas";
import { useToast } from "../../hooks/useToast";

interface SaasFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (listing: SaasListing) => void;
    editingListing?: SaasListing | null;
}

interface SaasFormContentProps {
    editingListing?: SaasListing | null;
    onClose: () => void;
    onSuccess: (listing: SaasListing) => void;
}

const SaasFormContent: React.FC<SaasFormContentProps> = ({
    editingListing,
    onClose,
    onSuccess,
}) => {
    const { showToast } = useToast();
    const isEditing = !!editingListing;

    const [name, setName] = useState(editingListing?.name || "");
    const [url, setUrl] = useState(editingListing?.url || "");
    const [revenue, setRevenue] = useState<number | string>(
        editingListing?.revenue ?? ""
    );
    const [description, setDescription] = useState(
        editingListing?.description || ""
    );
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage("");
        setIsLoading(true);

        try {
            const numericRevenue = parseFloat(String(revenue)) || 0;

            if (isEditing && editingListing) {
                const res = await updateSaasListing(editingListing.id, {
                    name: name.trim(),
                    url: url.trim(),
                    revenue: numericRevenue,
                    description: description.trim(),
                });
                showToast("SaaS listing updated successfully", "success");
                onSuccess(res.listing);
            } else {
                const res = await createSaasListing({
                    name: name.trim(),
                    url: url.trim(),
                    revenue: numericRevenue,
                    description: description.trim(),
                });
                showToast(
                    "SaaS published to directory successfully",
                    "success"
                );
                onSuccess(res.listing);
            }
            onClose();
        } catch (err: unknown) {
            const error = err as { message?: string; details?: string };
            const msg =
                error.details || error.message || "Failed to save listing";
            setErrorMessage(msg);
            showToast(msg, "error");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            {errorMessage && (
                <div className="p-3 rounded bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container text-body-sm">
                    {errorMessage}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Startup name
                    </span>
                    <input
                        type="text"
                        placeholder="e.g. InvoiceSnap"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                        minLength={2}
                        maxLength={200}
                        className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/20"
                    />
                </label>

                <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Website URL
                    </span>
                    <input
                        type="url"
                        placeholder="https://invoicesnap.io"
                        value={url}
                        onChange={e => setUrl(e.target.value)}
                        required
                        className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/20"
                    />
                </label>
            </div>

            <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Monthly revenue (USD)
                </span>
                <input
                    type="number"
                    placeholder="e.g. 2400"
                    min="0"
                    step="any"
                    value={revenue}
                    onChange={e => setRevenue(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/20"
                />
            </label>

            <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Description
                </span>
                <textarea
                    rows={3}
                    placeholder="Brief summary of your SaaS, customer base, and tech stack."
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                    minLength={10}
                    className="w-full px-3.5 py-2.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/20 resize-none"
                />
            </label>

            <div className="flex items-center justify-end gap-gutter-sm mt-gutter-xs">
                <button
                    type="button"
                    onClick={onClose}
                    disabled={isLoading}
                    className="px-4 py-2.5 rounded bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-5 py-2.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-primary/50 dark:border-dark-primary/50 font-label text-label-lg hover:opacity-90 disabled:opacity-50 transition-opacity"
                >
                    {isLoading
                        ? "Saving..."
                        : isEditing
                          ? "Save changes"
                          : "Publish listing"}
                </button>
            </div>
        </form>
    );
};

export const SaasFormModal: React.FC<SaasFormModalProps> = ({
    isOpen,
    onClose,
    onSuccess,
    editingListing,
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={editingListing ? "Edit SaaS listing" : "List a new SaaS"}
        >
            <SaasFormContent
                key={editingListing?.id ?? "create-new"}
                editingListing={editingListing}
                onClose={onClose}
                onSuccess={onSuccess}
            />
        </Modal>
    );
};
