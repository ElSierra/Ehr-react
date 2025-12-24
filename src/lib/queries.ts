import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient, type TokenResponse, tokenStorage } from "./api";

// Auth API calls
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  gender: string;
  role: string;
}

export interface User {
  id: string;
  email: string;
  role: string;
  gender: {
    GenderType: string;
    Valid: boolean;
  };
}

export interface UserResponse {
  data: User;
  message: string;
  status: number;
}

export interface Patient {
  id: string;
  fullName: string;
  dob: string;
  gender: string;
  phone: string;
}

export interface PatientsResponse {
  data: {
    count: number;
    patients: Patient[];
  };
  message: string;
  status: number;
}

export interface CreateEncounterData {
  patientId: string;
  notes: string;
}

export interface CreatePrescriptionData {
  encounterId: string;
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Prescription {
  prescriptionId: string;
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  createdBy: string;
  createdByEmail: string;
  createdAt: string;
  updatedAt: string;
}

export interface Encounter {
  encounterId: string;
  patientId: string;
  clinicianId: string;
  clinicianRole: string;
  notes: string;
  encounterCreatedAt: string;
  encounterUpdatedAt: string;
  prescription?: Prescription;
}

export interface EncountersResponse {
  data: {
    count: number;
    encounters: Encounter[];
  };
  message: string;
  status: number;
}

export interface AuditLogEntry {
  action: string;
  createdAt: {
    Time: string;
    Valid: boolean;
  };
  entityId: string;
  entityType: string;
  timestamp: string;
}

export interface AuditLogsResponse {
  data: {
    logs: AuditLogEntry[];
  };
  message: string;
  status: number;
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
    ): Promise<TokenResponse> => {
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
      return apiClient.get<UserResponse>("/auth/me");
    },
    enabled: !!tokenStorage.getAccessToken(),
    retry: false,
  });
}

export function useCreatePatient() {
  return useMutation({
    mutationFn: async (patientData: any) => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      const response = await apiClient.post("/patients", patientData);
      return response;
    },
    onSuccess: () => {
      // Invalidate and refetch patients data
      // queryClient.invalidateQueries({ queryKey: queryKeys.patients.all });
    },
  });
}

export function useGetPatients() {
  return useQuery({
    queryKey: ["patients"],
    queryFn: async () => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      const response = await apiClient.get<PatientsResponse>("/patients");
      return response;
    },
    enabled: !!tokenStorage.getAccessToken(),
    retry: false,
  });
}

export function useCreateEncounter() {
  return useMutation({
    mutationFn: async (encounterData: CreateEncounterData) => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      const response = await apiClient.post("/encounters", encounterData);
      return response;
    },
    onSuccess: () => {
      // Invalidate and refetch encounters data
      // queryClient.invalidateQueries({ queryKey: queryKeys.encounters.all });
    },
  });
}

export function useGetPatientRecords(patientId: string) {
  return useQuery({
    queryKey: ["patients", patientId, "records"],
    queryFn: async () => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      const response = await apiClient.get(`/patients/${patientId}/records`);
      return response;
    },
    enabled: !!tokenStorage.getAccessToken(),
    retry: false,
  });
}

export function useGetEncounters() {
  return useQuery({
    queryKey: ["encounters"],
    queryFn: async () => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      const response = await apiClient.get<EncountersResponse>("/encounters");
      return response;
    },
    enabled: !!tokenStorage.getAccessToken(),
    retry: false,
  });
}

export function useCreatePrescription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (prescriptionData: CreatePrescriptionData) => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      const response = await apiClient.post("/prescriptions", prescriptionData);
      return response;
    },
    onSuccess: () => {
      // Invalidate and refetch encounters data
      queryClient.invalidateQueries({ queryKey: ["encounters"] });
    },
  });
}

export function useGetMyAuditLogs() {
  return useQuery({
    queryKey: ["audit-logs", "me"],
    queryFn: async () => {
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        throw new Error("Not authenticated");
      }
      const response = await apiClient.get<AuditLogsResponse>("/audit-logs");
      return response;
    },
    enabled: !!tokenStorage.getAccessToken(),
    retry: false,
  });
}
