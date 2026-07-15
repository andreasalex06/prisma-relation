import { prisma } from "../lib/prisma.js";
export const createUser = async (name, email) => {
    return prisma.user.create({
        data: {
            name,
            email,
        },
    });
};
export const getUsers = async () => {
    return prisma.user.findMany({
        include: {
            products: true,
        },
    });
};
//# sourceMappingURL=user.service.js.map