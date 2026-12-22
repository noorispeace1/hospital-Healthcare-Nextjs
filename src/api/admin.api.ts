import apiClient from "@/lib/apiClient";
import type {
  AdminAnalytics,
  AppointmentItem,
  DoctorItem,
  PaymentItem,
  ScheduleItem,
} from "@/types/dashboard.type";

export function getAdminAnalytics() {
  return apiClient<{ data: AdminAnalytics }>("/analytics/admin-analytics");
}

export function getAllDoctors(params?: {
  verificationStatus?: string;
  page?: number;
  limit?: number;
  searchTerm?: string;
}) {
  return apiClient<{ data: DoctorItem[]; meta?: { total: number } }>("/doctor/all-doctors", {
    query: params,
  });
}

export function approveDoctor(payload: {
  doctorId: string;
  verificationStatus: "APPROVED" | "REJECTED";
  rejectionReason?: string;
}) {
  return apiClient("/doctor/approve-doctor", {
    method: "POST",
    body: payload,
  });
}

export function updateDoctorStatus(payload: {
  doctorId: string;
  status: "ACTIVE" | "BLOCKED";
}) {
  return apiClient(`/doctor/status/${payload.doctorId}`, {
    method: "PATCH",
    body: { status: payload.status },
  });
}

export function deleteDoctor(doctorId: string) {
  return apiClient(`/doctor/${doctorId}`, {
    method: "DELETE",
  });
}

export function getAllAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  return apiClient<{ data: AppointmentItem[]; meta?: { total: number } }>(
    "/appointment/all-appointments",
    { query: params }
  );
}

export function getAllPayments(params?: { page?: number; limit?: number }) {
  return apiClient<{ data: PaymentItem[]; meta?: { total: number } }>("/payment/all-payments", {
    query: params,
  });
}

export function getAllSchedules(params?: { page?: number; limit?: number }) {
  return apiClient<{ data: ScheduleItem[]; meta?: { total: number } }>("/schedule/all-schedules", {
    query: params,
  });
}
