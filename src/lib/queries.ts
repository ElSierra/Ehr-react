import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient, type TokenResponse, tokenStorage } from "./api";

// Auth API calls
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name?: string;
  confirmPassword?: string;
}

// Query keys
export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
  },
  // Add more query keys as needed
  users: {
    all: ["users"] as const,
    detail: (id: string) => ["users", id] as const,
  },
};

// Auth hooks
export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      credentials: LoginCredentials
    ): Promise<
      TokenResponse
    > => {
      const response = await apiClient.post<TokenResponse>(
        "/auth/login",
        credentials
      );
      return response;
    },
    onSuccess: (data) => {
      console.log("🚀 ~ useLogin ~ data:", data);

      // Store tokens in cookies
      tokenStorage.setTokens(data.data.accessToken, data.data.refreshToken);

      // Invalidate and refetch user data
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      credentials: RegisterCredentials
    ): Promise<TokenResponse> => {
      const response = await apiClient.post<TokenResponse>(
        "/auth/register",
        credentials
      );
      return response;
    },
    onSuccess: (data) => {
      // Store tokens in cookies
      tokenStorage.setTokens(data.accessToken, data.refreshToken);

      // Invalidate and refetch user data
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      // Optional: call logout endpoint if your API has one
      try {
        await apiClient.post("/auth/logout");
      } catch (error) {
        // Continue with local logout even if API call fails
        console.error("Logout API error:", error);
      }
    },
    onSuccess: () => {
      // Clear tokens from cookies
      tokenStorage.clearTokens();

      // Clear all queries
      queryClient.clear();
    },
  });
}

export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: async () => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      return apiClient.get("/auth/me");
    },
    enabled: !!tokenStorage.getAccessToken(),
    retry: false,
  });
}

// Example: Add more queries/mutations as needed
export function useUsers() {
  return useQuery({
    queryKey: queryKeys.users.all,
    queryFn: () => apiClient.get("/users"),
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => apiClient.get(`/users/${id}`),
    enabled: !!id,
  });
}
