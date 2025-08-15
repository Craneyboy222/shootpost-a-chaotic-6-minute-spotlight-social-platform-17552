import Joi from 'joi';

export const userSchema = Joi.object({
  id: Joi.string().required(),
  username: Joi.string().min(3).max(30).required(),
  password: Joi.string().min(8).required(),
  profileDecorations: Joi.array().items(Joi.string()),
  friendsList: Joi.array().items(Joi.string()),
  createdAt: Joi.date()
});

export const postSchema = Joi.object({
  id: Joi.string().required(),
  userId: Joi.string().required(),
  content: Joi.string().required(),
  contentType: Joi.string().valid('text', 'image', 'video').required(),
  createdAt: Joi.date(),
  views: Joi.number().default(0),
  comments: Joi.array().items(Joi.string())
});

export const commentSchema = Joi.object({
  id: Joi.string().required(),
  postId: Joi.string().required(),
  userId: Joi.string().required(),
  content: Joi.string().required(),
  createdAt: Joi.date()
});