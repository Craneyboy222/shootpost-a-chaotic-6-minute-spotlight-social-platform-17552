import { User, Post, Comment, ProfileDecoration } from '../models';
import faker from 'faker';

export const seedDatabase = async () => {
  for (let i = 0; i < 10; i++) {
    const user = await User.create({
      username: faker.internet.userName(),
      password: faker.internet.password(),
      profileDecorations: [],
      friendsList: [],
      createdAt: new Date(),
    });

    for (let j = 0; j < 5; j++) {
      const post = await Post.create({
        userId: user.id,
        content: faker.content.paragraph(),
        contentType: 'text',
        createdAt: new Date(),
        views: 0,
        comments: [],
      });

      for (let k = 0; k < 3; k++) {
        await Comment.create({
          postId: post.id,
          userId: user.id,
          content: faker.content.sentence(),
          createdAt: new Date(),
        });
      }
    }
  }
};