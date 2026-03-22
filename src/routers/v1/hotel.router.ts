import express from 'express';
import { createUserHandler, deleteUserHandler, getAllUserHandler, getUserBYIdHandler } from '../../controllers/user.controller';
import { userSchema } from '../../validators/hotel.validator';
import { validateRequestBody } from '../../validators';

const userRouter = express.Router();

userRouter.post('/',validateRequestBody(userSchema), createUserHandler); 
userRouter.get('/:id', getUserBYIdHandler);
userRouter.get('/', getAllUserHandler);
userRouter.delete('/:id', deleteUserHandler); 

userRouter.get('/health', (req, res) => {
    res.status(200).send('OK');
});

export default userRouter;