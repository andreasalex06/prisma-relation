import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

const productSortFields = ["price", "name", "stock", "createdAt"] as const;
type ProductSortField = (typeof productSortFields)[number];

const isProductSortField = (value: unknown): value is ProductSortField => {
  return typeof value === "string" && productSortFields.includes(value as ProductSortField);
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, stock, userId } = req.body;

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
        userId: Number(userId),
      },
      include: {
        user: true,
      },
    });

    res.status(201).json({
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create product",
      error,
    });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { minPrice, sortBy, order, take, skip } = req.query;

    const sortField = isProductSortField(sortBy) ? sortBy : undefined;
    const sortOrder = order === "desc" ? "desc" : "asc";

    const products = await prisma.product.findMany({
      where: minPrice
        ? {
            price: {
              gte: Number(minPrice),
            },
          }
        : {},
      ...(sortField
        ? {
            orderBy: {
              [sortField]: sortOrder,
            },
          }
        : {}),
      ...(take ? { take: Number(take) } : {}),
      ...(skip ? { skip: Number(skip) } : {}),
      include: {
        user: true,
      },
    });

    res.json({
      message: "Products retrieved successfully",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get products",
      error,
    });
  }
};
