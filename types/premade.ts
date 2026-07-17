export type PremadeBundleItem = {
    isin: string;
    name: string;
    amcLogo?: string;
    percentage: number;
};

export type PremadeBundleCategory = {
    subCategory: string;
    percentage: number;
    items: PremadeBundleItem[];
};

export type PremadeBundle = {
    id: string;
    name: string;
    description?: string;
    bundle: PremadeBundleCategory[];
};

export type PremadeBundlesResponse = {
    funds: PremadeBundle[];
};
