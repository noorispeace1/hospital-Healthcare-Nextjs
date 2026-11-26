import apiClient from "@/lib/apiClient";
import type {
  AppointmentItem,
  DoctorAnalytics,
  DoctorItem,
  ScheduleItem,
} from "@/types/dashboard.type";

export function getDoctorAnalytics() {
  return apiClient<{ data: DoctorAnalytics }>("/analytics/doctor-analytics");
}

export function getDoctorAppointments() {
  return apiClient<{ data: AppointmentItem[] }>("/appointment/doctor-appointments");
}

export function updateAppointmentStatus(payload: {
  appointmentId: string;
  status: "CONFIRMED" | "ONGOING" | "COMPLETED" | "CANCELLED";
}) {
  return apiClient(`/appointment/update-status/${payload.appointmentId}`, {
    method: "PATCH",
    body: { status: payload.status },
  });
}

export function getMySchedules() {
  return apiClient<{ data: ScheduleItem[] }>("/schedule/my-schedules");
}

export function createSchedule(payload: {
  startDateTime: string;
  endDateTime: string;
  meetingLink: string;
}) {
  return apiClient<{ data: ScheduleItem }>("/schedule/create-schedule", {
    method: "POST",
    body: payload,
  });
}

export function publishSchedule(scheduleId: string) {
  return apiClient(`/schedule/publish-schedule/${scheduleId}`, {
    method: "PATCH",
  });
}

export function deleteSchedule(scheduleId: string) {
  return apiClient(`/schedule/${scheduleId}`, {
    method: "DELETE",
  });
}

export function updateDoctorProfile(payload: {
  bio?: string;
  consultationFee?: number;
  contactNumber?: string;
  experienceYears?: number;
  address?: string;
  qualifications?: string;
  specialization?: string;
}) {
  return apiClient<{ data: DoctorItem }>("/doctor/update-my-profile", {
    method: "PATCH",
    body: payload,
  });
}
