import { eq } from 'drizzle-orm';
import { users } from '../db/schema';
import { User } from '../types/user.types';
import { db } from '../db/connection';
import NotFoundError from '../errors/NotFoundError';
import { ExecuteResultSync } from 'drizzle-orm/sqlite-core';

export class AuthRepository {

    async findById(id: string): Promise<User> {
        const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
        if (result.length === 0) {
            throw new NotFoundError('Invalid user ID');
        }
        return this.mapToUser(result[0]);
    }

    async findByEmail(email: string): Promise<User> {

        const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (result.length === 0) {
            throw new NotFoundError('Invalid email');
        }
        return this.mapToUser(result[0]);
    }

    async create(user: User): Promise<User> {
        await db.insert(users).values(user);

        const result = await this.findById(user.id);
        if (!result) {
            throw new NotFoundError('Invalid user ID');
        }
        return result;
    }

    private mapToUser(row: any): User {
        return {
            id: row.id,
            email: row.email,
            firstName: row.firstName,
            lastName: row.lastName,
            passwordHash: row.passwordHash,
            role: row.role
        };
    }
}