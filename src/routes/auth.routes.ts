import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

export const createAuthRoutes = (): Router => {

    const authController = new AuthController();

    const router = Router();

    router.post('/register', authController.register);
    router.post('/login', authController.login);
    router.get('/whoAmI', authController.whoAmI)
    router.post('/logout', authController.logout);
    return router;
};