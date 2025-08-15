/* TypeScript types */
export type User = {
  id: string;
  username: string;
  password: string;
  profileDecorations: ProfileDecoration[];
  friendsList: string[];
  createdAt: Date;
};

export type Post = {
  id: string;
  userId: string;
  content: string;
  contentType: 'text' | 'image' | 'video';
  createdAt: Date;
  views: number;
  comments: Comment[];
};

export type Comment = {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: Date;
};

export type ProfileDecoration = {
  id: string;
  userId: string;
  type: 'art' | 'sticker' | 'banner';
  content: string;
  createdAt: Date;
};