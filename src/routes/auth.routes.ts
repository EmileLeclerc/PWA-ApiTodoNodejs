import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

export const createAuthRoutes = (): Router => {

    const authController = new AuthController();

    const router = Router();

    router.get('/register', authController.register);
    router.get('/login', authController.login);
    return router;
};