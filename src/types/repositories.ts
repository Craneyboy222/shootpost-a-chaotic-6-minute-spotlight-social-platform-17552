import { IUser, IPost, IComment, IProfileDecoration } from './database';

export interface UserRepository {
  findById(id: string): Promise<IUser | null>;
  create(user: Partial<IUser>): Promise<IUser>;
  update(id: string, user: Partial<IUser>): Promise<IUser | null>;
  delete(id: string): Promise<void>;
}

export interface PostRepository {
  findById(id: string): Promise<IPost | null>;
  create(post: Partial<IPost>): Promise<IPost>;
  update(id: string, post: Partial<IPost>): Promise<IPost | null>;
  delete(id: string): Promise<void>;
}

export interface CommentRepository {
  findById(id: string): Promise<IComment | null>;
  create(comment: Partial<IComment>): Promise<IComment>;
  update(id: string, comment: Partial<IComment>): Promise<IComment | null>;
  delete(id: string): Promise<void>;
}

export interface ProfileDecorationRepository {
  findById(id: string): Promise<IProfileDecoration | null>;
  create(profileDecoration: Partial<IProfileDecoration>): Promise<IProfileDecoration>;
  update(id: string, profileDecoration: Partial<IProfileDecoration>): Promise<IProfileDecoration | null>;
  delete(id: string): Promise<void>;
}