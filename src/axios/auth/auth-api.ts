import axiosInstance from "../axios-instance";

export type UserRole = "admin" | "staff" | "user";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    user: LoginUser;
    sessionId: string;
  };
}

export const loginApi = async (
  credentials: LoginPayload,
): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>(
    "/auth/login",
    credentials,
  );

  return response.data;
};