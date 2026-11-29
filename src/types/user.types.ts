export interface User {
    id: string;
    username: string;
    passwordHash: string;
    role: string;
}
export interface CreateUserRequest {
    username: string;
    password: string;
}

export interface LoginRequest {
    username: string;
    password: string;
}
