import { prisma } from "../lib/prisma.js";
export const createProduct = async (name, price, stock, userId) => {
    return prisma.product.create({
        data: {
            name,
            price,
            stock,
            userId,
        },
        include: {
            user: true,
        },
    });
};
export const getProducts = async (query) => {
    const { minPrice, sortBy, order, take, skip } = query;
    return prisma.product.findMany({
        where: minPrice
            ? {
                price: {
                    gte: minPrice,
                },
            }
            : {},
        ...(sortBy
            ? {
                orderBy: {
                    [sortBy]: order || "asc",
                },
            }
            : {}),
        ...(take ? { take } : {}),
        ...(skip ? { skip } : {}),
        include: {
            user: true,
        },
    });
};
//# sourceMappingURL=product.service.js.map