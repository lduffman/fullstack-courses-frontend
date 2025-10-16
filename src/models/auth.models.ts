export type AuthRequest = {
    email: string,
    password: string
}

export type AuthResponse = {
    userId: string,
    email: string,
    token: string,
    expiresIn: number
}

export type AuthLocalStorage = {
    token?: string,
    expiresAt?: string
}