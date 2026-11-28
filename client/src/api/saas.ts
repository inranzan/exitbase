// saas listings api calls

import { apiClient } from "./client";
import type {
    CreateSaasInput,
    SaasListingsResponse,
    SingleSaasResponse,
    UpdateSaasInput,
} from "../types/saas";

// fetch all saas listings
export const getSaasListings = async (): Promise<SaasListingsResponse> => {
    return apiClient<SaasListingsResponse>("/saas", {
        method: "GET",
    });
};

// fetch single saas listing by id
export const getSaasById = async (id: number): Promise<SingleSaasResponse> => {
    return apiClient<SingleSaasResponse>(`/saas/${id}`, {
        method: "GET",
    });
};

// create new saas listing
export const createSaasListing = async (
    data: CreateSaasInput
): Promise<SingleSaasResponse> => {
    return apiClient<SingleSaasResponse>("/saas", {
        method: "POST",
        body: JSON.stringify(data),
    });
};

// update saas listing
export const updateSaasListing = async (
    id: number,
    data: UpdateSaasInput
): Promise<SingleSaasResponse> => {
    return apiClient<SingleSaasResponse>(`/saas/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
};

// delete saas listing
export const deleteSaasListing = async (
    id: number
): Promise<{ message: string }> => {
    return apiClient<{ message: string }>(`/saas/${id}`, {
        method: "DELETE",
    });
};
