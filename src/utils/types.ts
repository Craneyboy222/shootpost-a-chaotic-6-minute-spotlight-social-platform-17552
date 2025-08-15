export interface User {
  id: string;
  username: string;
  password: string;
  profileDecorations: string[];
  friendsList: string[];
  createdAt: Date;
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  contentType: string;
  createdAt: Date;
  views: number;
  comments: string[];
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: Date;
}

export interface ProfileDecoration {
  id: string;
  userId: string;
  type: string;
  content: string;
  createdAt: Date;
}