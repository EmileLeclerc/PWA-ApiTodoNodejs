import { userInfo } from 'node:os';
import { AuthRepository } from '../repositories/auth.repository';
import { User, LoginRequest, CreateUserRequest } from '../types/user.types';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
const authRepository = new AuthRepository();

export class AuthService {


    async getUserById(id: string): Promise<User> {
        return await authRepository.findById(id);
    }
    async getUserByEmail(name: string): Promise<User> {
        return await authRepository.findByEmail(name);
    }
    async createUser(data: CreateUserRequest): Promise<string> {

        const id = uuidv4();
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = {
            id,
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            passwordHash: hashedPassword,
            role: "user", 
        };
        await authRepository.create(user);
        return 'user created, you may now login';
    }

    async login(data: LoginRequest): Promise<User> {
        const email = data.email;

        const user = await this.getUserByEmail(email);
        const pwmatch = await bcrypt.compare(data.password, user.passwordHash)

        if (!pwmatch) {
            throw "invalid credentials";
        } else {
            return user;
        }
    }

}

