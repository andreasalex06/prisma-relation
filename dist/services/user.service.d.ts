export declare const createUser: (name: string, email: string) => Promise<{
    id: number;
    name: string;
    email: string;
}>;
export declare const getUsers: () => Promise<({
    products: {
        id: number;
        name: string;
        price: number;
        stock: number;
        userId: number;
        createdAt: Date;
        updatedAt: Date;
    }[];
} & {
    id: number;
    name: string;
    email: string;
})[]>;
//# sourceMappingURL=user.service.d.ts.map