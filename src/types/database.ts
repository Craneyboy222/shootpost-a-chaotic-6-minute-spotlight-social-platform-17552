import { Document } from 'mongoose';

export interface IUser extends Document {
  username: string;
  password: string;
  profileDecorations: any[];
  friendsList: any[];
  createdAt: Date;
}

export interface IPost extends Document {
  userId: string;
  content: string;
  contentType: string;
  createdAt: Date;
  views: number;
  comments: any[];
}

export interface IComment extends Document {
  postId: string;
  userId: string;
  content: string;
  createdAt: Date;
}

export interface IProfileDecoration extends Document {
  userId: string;
  type: string;
  content: string;
  createdAt: Date;
}