import apiClient from "@/lib/apiClient";
import type {
  LoginPayload,
  RegistrationPayload,
  VerifyAccountPayload,
} from "@/types";

export function userLogin(payload: LoginPayload) {
  return apiClient("/auth/login", { method: "POST", body: payload });
}

export function verifyAccount(payload: VerifyAccountPayload) {
  return apiClient("/auth/verify-email", { method: "POST", body: payload });
}

export function userRegistration(payload: RegistrationPayload) {
  return apiClient("/auth/register", { method: "POST", body: payload });
}

export function userLogout() {
  return apiClient("/auth/logout", { method: "POST" });
}

export function getMe() {
  return apiClient("/auth/me");
}

export function googleOAuth(payload: { idToken: string }) {
  return apiClient("/auth/google", { method: "POST", body: payload });
}

export function updateProfile(payload: {
  name?: string;
  email?: string;
  contactNumber?: string;
  address?: string;
}) {
  return apiClient("/user/profile", { method: "PATCH", body: payload });
}

export function changePassword(payload: {
  oldPassword?: string;
  newPassword: string;
}) {
  return apiClient("/user/change-password", { method: "POST", body: payload });
}

export function deleteAccount() {
  return apiClient("/user/account", { method: "DELETE" });
}

export function uploadProfileImage(formData: FormData) {
  return apiClient("/user/profile-image", { method: "PATCH", body: formData });
}
