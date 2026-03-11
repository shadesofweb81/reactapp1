import { getUserApiUrl, getErpApiUrl, API_CONFIG } from '../api/apiUrls';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    refreshToken?: string;
    user: UserProfile;
}

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    [key: string]: unknown;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const jsonHeaders = (token?: string): HeadersInit => ({
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

async function handleResponse<T>(res: Response): Promise<T> {
    if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errorText}`);
    }
    return res.json() as Promise<T>;
}

// ─── User Auth Service ────────────────────────────────────────────────────────

/**
 * Login with email and password.
 * POST /api/auth/User/login
 */
export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
    const res = await fetch(getUserApiUrl('/login'), {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify(payload),
    });
    return handleResponse<AuthResponse>(res);
};

/**
 * Register a new user.
 * POST /api/auth/User/register
 */
export const register = async (payload: RegisterPayload): Promise<AuthResponse> => {
    const res = await fetch(getUserApiUrl('/register'), {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify(payload),
    });
    return handleResponse<AuthResponse>(res);
};

/**
 * Get the current authenticated user's profile.
 * GET /api/auth/User/profile
 */
export const getUserProfile = async (token: string): Promise<UserProfile> => {
    const res = await fetch(getUserApiUrl('/profile'), {
        method: 'GET',
        headers: jsonHeaders(token),
    });
    return handleResponse<UserProfile>(res);
};

/**
 * Update the current authenticated user's profile.
 * PUT /api/auth/User/profile
 */
export const updateUserProfile = async (
    token: string,
    data: Partial<UserProfile>,
): Promise<UserProfile> => {
    const res = await fetch(getUserApiUrl('/profile'), {
        method: 'PUT',
        headers: jsonHeaders(token),
        body: JSON.stringify(data),
    });
    return handleResponse<UserProfile>(res);
};

/**
 * Logout the current user.
 * POST /api/auth/User/logout
 */
export const logout = async (token: string): Promise<void> => {
    const res = await fetch(getUserApiUrl('/logout'), {
        method: 'POST',
        headers: jsonHeaders(token),
    });
    await handleResponse<void>(res);
};

/**
 * Refresh the access token using a refresh token.
 * POST /api/auth/User/refresh-token
 */
export const refreshToken = async (refreshTokenValue: string): Promise<AuthResponse> => {
    const res = await fetch(getUserApiUrl('/refresh-token'), {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify({ refreshToken: refreshTokenValue }),
    });
    return handleResponse<AuthResponse>(res);
};

/**
 * Get all users (admin).
 * GET /api/auth/User
 */
export const getUsers = async (token: string): Promise<UserProfile[]> => {
    const res = await fetch(getUserApiUrl(API_CONFIG.ENDPOINTS.USER_AUTH_BASE), {
        method: 'GET',
        headers: jsonHeaders(token),
    });
    return handleResponse<UserProfile[]>(res);
};

/**
 * Get a user by ID.
 * GET /api/auth/User/{id}
 */
export const getUserById = async (token: string, id: string): Promise<UserProfile> => {
    const res = await fetch(getUserApiUrl(`${API_CONFIG.ENDPOINTS.USER_AUTH_BASE}/${id}`), {
        method: 'GET',
        headers: jsonHeaders(token),
    });
    return handleResponse<UserProfile>(res);
};