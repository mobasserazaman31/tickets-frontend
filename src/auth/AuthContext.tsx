import React from 'react';
import { createContext } from 'react'

export type AuthStatus = 'loading' | 'ready' | 'unavailable'

export type User = {
    id: string;
    username?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    roles: string[];
};

export type AuthContextType = {
    user: User | null
    isLoading: boolean
    isAuthenticated: boolean
    login: () => void
    logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function useAuthContext() {
    const context = React.useContext(AuthContext)
    if (!context) {
        throw new Error('useAuthContext must be used within an AuthProvider')
    }
    return context
}

