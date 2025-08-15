/* User seed data */
export async function seedUsers(prisma) {
  await prisma.users.createMany({
    data: [
      { username: 'john_doe', password: 'hashed_password1', profileDecorations: '{}', friendsList: '{}' },
      { username: 'jane_doe', password: 'hashed_password2', profileDecorations: '{}', friendsList: '{}' }
    ]
  });
}