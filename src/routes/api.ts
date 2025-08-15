import express from 'express';
import usersRouter from './users';
import postsRouter from './posts';
import searchRouter from './search';

const router = express.Router();

router.use('/users', usersRouter);
router.use('/posts', postsRouter);
router.use('/search', searchRouter);

export default router;