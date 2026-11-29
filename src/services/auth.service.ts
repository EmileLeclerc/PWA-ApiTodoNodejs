import { userInfo } from 'node:os';
import { AuthRepository } from '../repositories/auth.repository';
import { User, LoginRequest, CreateUserRequest } from '../types/user.types';
import { v4 as uuidv4 } from 'uuid';
const bcrypt = require('bcrypt');
const authRepository = new AuthRepository();

export class AuthService {


    async getUserById(id: string): Promise<User> {
        return await authRepository.findById(id);
    }
    async getUserByName(name: string): Promise<User> {
        return await authRepository.findByUsername(name);
    }
    async createUser(data: CreateUserRequest): Promise<string> {

        const id = uuidv4();
        const hashedPassword = bcrypt.hash(data.password);
        const user = {
            id,
            username: data.username,
            passwordHash: hashedPassword,
            role: "user", 
        };
        await authRepository.create(user);
        return 'user created, you may now login';
    }

    async login(data: LoginRequest) {
        const username = data.username;

        const user = await this.getUserByName(username);
        const pwmatch = await bcrypt.compare(data.password, user.passwordHash)

        if (pwmatch) {
            //login?
            return user;
        } else {
            return null;
        }
    }
}

