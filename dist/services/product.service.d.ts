type GetProductsQuery = {
    minPrice?: number;
    sortBy?: "price" | "name" | "stock" | "createdAt";
    order?: "asc" | "desc";
    take?: number;
    skip?: number;
};
export declare const createProduct: (name: string, price: number, stock: number, userId: number) => Promise<{
    user: {
        id: number;
        name: string;
        email: string;
    };
} & {
    id: number;
    name: string;
    price: number;
    stock: number;
    userId: number;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const getProducts: (query: GetProductsQuery) => Promise<({
    user: {
        id: number;
        name: string;
        email: string;
    };
} & {
    id: number;
    name: string;
    price: number;
    stock: number;
    userId: number;
    createdAt: Date;
    updatedAt: Date;
})[]>;
export {};
//# sourceMappingURL=product.service.d.ts.map