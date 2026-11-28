// saas listing types

export interface SaasSeller {
    id: number;
    name: string;
    email: string;
}

export interface SaasListing {
    id: number;
    user_id: number;
    name: string;
    url: string;
    description: string;
    revenue: string | number;
    created_at: string;
    updated_at: string;
    seller?: SaasSeller | null;
}

export interface CreateSaasInput {
    name: string;
    url: string;
    description: string;
    revenue: number;
}

export interface UpdateSaasInput {
    name?: string;
    url?: string;
    description?: string;
    revenue?: number;
}

export interface SaasListingsResponse {
    message: string;
    listings: SaasListing[];
    count: number;
}

export interface SingleSaasResponse {
    message?: string;
    listing: SaasListing;
}
