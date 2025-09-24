const API_URL = "http://localhost:4000/api";

export interface AuthTokens {
  access_token: string;
  refresh_token?: string;
  scope: string;
  token_type: string;
  expiry_date?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

// Auth API functions
export const authAPI = {
  // Initiate Google OAuth flow
  initiateGoogleAuth: () => {
    window.location.href = `${API_URL}/auth/google`;
  },

  // Handle OAuth callback and store tokens
  handleOAuthCallback: async (code: string): Promise<AuthTokens> => {
    const response = await fetch(`${API_URL}/auth/google/exchange`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code }),
    });
    if (!response.ok) {
      throw new Error('Failed to authenticate');
    }
    return response.json();
  },

  // Get user info using stored tokens
  getUserInfo: async (): Promise<User> => {
    const tokens = authAPI.getStoredTokens();
    if (!tokens) {
      throw new Error('No authentication tokens found');
    }

    const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user info');
    }

    return response.json();
  },

  // Token management
  storeTokens: (tokens: AuthTokens) => {
    localStorage.setItem('auth_tokens', JSON.stringify(tokens));
  },

  getStoredTokens: (): AuthTokens | null => {
    const stored = localStorage.getItem('auth_tokens');
    return stored ? JSON.parse(stored) : null;
  },

  clearTokens: () => {
    localStorage.removeItem('auth_tokens');
  },

  // Check if tokens are valid
  isTokenValid: (): boolean => {
    const tokens = authAPI.getStoredTokens();
    if (!tokens) return false;

    // Check if token has expired
    if (tokens.expiry_date && Date.now() >= tokens.expiry_date) {
      authAPI.clearTokens();
      return false;
    }

    return true;
  },

  // Logout
  logout: () => {
    authAPI.clearTokens();
    window.location.href = '/login';
  }
};

// Generic API function with auth headers
export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const tokens = authAPI.getStoredTokens();
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (tokens?.access_token) {
    defaultHeaders.Authorization = `Bearer ${tokens.access_token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (response.status === 401) {
    // Token expired or invalid
    authAPI.clearTokens();
    window.location.href = '/login';
    throw new Error('Authentication required');
  }

  return response;
};
