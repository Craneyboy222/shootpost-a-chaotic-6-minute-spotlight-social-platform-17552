import { testUser, testPost } from './tests';

export const userFixture = async () => {
  // Setup user in the database
  return testUser;
};

export const postFixture = async () => {
  // Setup post in the database
  return testPost;
};