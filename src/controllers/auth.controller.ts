import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { CreateUserRequest } from '../types/user.types';

const authService = new AuthService();

export class AuthController {

    register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        
        const userRequest: CreateUserRequest = req.body;
        try {
            const user = await authService.createUser(userRequest);
            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    };

    login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const username = req.body.username;
        const password = req.body.password;
        try {
            const user = await authService.login(req.body);
            req.session.user = user;
            res.status(200).json({ message: `welcome ${user.username}` });
        } catch (error) {
            next(error);
        }
    };

    logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            req.session.user = null;
            res.status(200).json({ message: `you have been logged out`});
        } catch (error) {
            next(error);
        }
    };
}