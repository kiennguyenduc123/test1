import express from'express';
import userRouter from'./userRouter';
import courseRouter from 'courseRouter';
import userProgressRouter from './userProgresRouter';
const router = express.Router();

router.use('/user', userRouter);
router.use('/course', courseRouter);
router.use('/userProgress', userProgressRouter);

export default router;

