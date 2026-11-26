import apiClient from "@/lib/apiClient";
import type {
  AppointmentItem,
  DoctorItem,
  ScheduleItem,
} from "@/types/dashboard.type";

export function getPublicDoctors(params?: {
  searchTerm?: string;
  specialization?: string;
  limit?: number;
}) {
  return apiClient<{ data: DoctorItem[]; meta?: { total: number } }>(
    "/doctor/public/all-doctors",
    { query: params },
  );
}

export function getAvailableTodayDoctors() {
  return apiClient<{ data: (DoctorItem & { schedules?: ScheduleItem[] })[] }>(
    "/doctor/public/available-today",
  );
}

export function getSinglePublicDoctor(doctorId: string) {
  return apiClient<{ data: DoctorItem & { schedules?: ScheduleItem[] } }>(
    `/doctor/public/${doctorId}`,
  );
}

export function getTodaysSchedules(doctorId: string) {
  return apiClient<{ data: ScheduleItem[] }>("/schedule/todays-schedule", {
    query: { doctorId, limit: 50 },
  });
}

export function bookAppointment(payload: { scheduleId: string }) {
  return apiClient<{ data: { paymentUrl: string } }>(
    "/appointment/book-appointment",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function payAppointment(payload: { appointmentId: string }) {
  return apiClient<{ data: { paymentUrl: string } }>(
    "/appointment/pay-appointment",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function getMyAppointments() {
  return apiClient<{ data: AppointmentItem[] }>("/appointment/my-appointments");
}

export function getSingleAppointment(appointmentId: string) {
  return apiClient<{ data: AppointmentItem }>(`/appointment/${appointmentId}`);
}
