// The primary focus seems not on products, thus providing a basic model.
import prisma from '../lib/database';

export const getAllProducts = async () => {
  return await prisma.product.findMany();
};

export const createProduct = async (name: string, price: number) => {
  return await prisma.product.create({
    data: {
      name,
      price,
    },
  });
};