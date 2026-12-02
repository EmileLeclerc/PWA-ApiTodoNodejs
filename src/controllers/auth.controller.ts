import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { CreateUserRequest } from '../types/user.types';
import bcrypt from 'bcrypt';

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
            const pwmatch = await bcrypt.compare(password, user.passwordHash)
            if (!req.session.user && pwmatch) {
                req.session.user = user;
                res.status(200).json({ message: `welcome ${user.username}` });
            }
            else if (req.session.user) {
                res.status(400).json({ message: `log out first` });
            }
            else if (!pwmatch) {
                res.status(400).json({ message: `wrong password` });
            }
        }        
        catch (error) {
            next(error);
        }
    };

    logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            if (req.session.user) {
                req.session.user = null;
                res.status(200).json({ message: `you have been logged out`});   
            }
            else {
                res.status(200).json({ message: `you were not logged in, nothing happened` });
            }
        } catch (error) {
            next(error);
        }
    };
}