import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { CreateUserRequest, User } from '../types/user.types';
import bcrypt from 'bcrypt';
import { isNull } from 'drizzle-orm';

const authService = new AuthService();

export class AuthController {

    register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const userRequest: CreateUserRequest = req.body;
        if (typeof userRequest.firstName == 'string' && typeof userRequest.lastName == 'string' && typeof userRequest.password == 'string' && typeof userRequest.email == 'string') {
            if (userRequest.email !== "" && userRequest.password !== "") {

                try {
                    const user = await authService.createUser(userRequest);
                    res.status(201).json(user);
                } catch (error) {
                    next(error);
                }
            }
            else {
                res.status(400).json({ message: `email and password cant be empty` });
            }
        }
        else {
            res.status(400).json({ message: `invalid credentials` });
        }
    };

    login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const email = req.body.email;
        const password = req.body.password;
        const user = await authService.login(req.body);
        const pwmatch = await bcrypt.compare(password, user.passwordHash)
        try {
            if (!req.session.user && pwmatch) {
                req.session.user = user;
                res.status(200).json({ id: user.id, email: user.email, role: user.role, firstName: user.firstName, lastName:user.lastName });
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

    whoAmI = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        if (!req.session.user) {
            res.status(400).json({ message: `you no one right now, log in first` });
        }
        else {
            const id = req.session.user.id;
            const email = req.session.user.email;
            const role = req.session.user.role;
            const firstName = req.session.user.firstName;
            const lastName = req.session.user.lastName;
            res.status(200).json({ id: id, email: email, role: role, firstName: firstName, lastName: lastName });
        }
    }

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