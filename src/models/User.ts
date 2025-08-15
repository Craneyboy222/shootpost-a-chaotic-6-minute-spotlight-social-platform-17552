import prisma from '../lib/database';

export const getUserById = async (id: string) => {
  return await prisma.user.findUnique({
    where: { id },
    include: {
      profileDecorations: true,
      friendsList: true,
      posts: true,
    },
  });
};

export const createUser = async (username: string, password: string) => {
  return await prisma.user.create({
    data: {
      username,
      password,
    },
  });
};