import { prisma } from "../lib/prisma.js";
export const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const user = await prisma.user.create({
            data: {
                name,
                email,
            },
        });
        res.status(201).json({
            message: "User created successfully",
            data: user,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to create user",
            error,
        });
    }
};
export const getUsers = async (_req, res) => {
    try {
        const users = await prisma.user.findMany({
            include: {
                products: true,
            },
        });
        res.json({
            message: "Users retrieved successfully",
            data: users,
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to get users",
            error,
        });
    }
};
//# sourceMappingURL=user.controller.js.map