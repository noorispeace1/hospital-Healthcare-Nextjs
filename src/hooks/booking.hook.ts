import {
  bookAppointment,
  getAvailableTodayDoctors,
  getMyAppointments,
  getPublicDoctors,
  getSingleAppointment,
  getSinglePublicDoctor,
  getTodaysSchedules,
  payAppointment,
} from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function usePublicDoctors(params?: {
  searchTerm?: string;
  specialization?: string;
  limit?: number;
}) {
  return useQuery({
    queryKey: ["public-doctors", params],
    queryFn: () => getPublicDoctors(params),
  });
}

export function useAvailableTodayDoctors() {
  return useQuery({
    queryKey: ["available-today-doctors"],
    queryFn: getAvailableTodayDoctors,
  });
}

export function useSinglePublicDoctor(doctorId?: string) {
  return useQuery({
    queryKey: ["single-public-doctor", doctorId],
    queryFn: () => getSinglePublicDoctor(doctorId as string),
    enabled: Boolean(doctorId),
  });
}

export function useTodaysSchedules(doctorId?: string) {
  return useQuery({
    queryKey: ["todays-schedules", doctorId],
    queryFn: () => getTodaysSchedules(doctorId as string),
    enabled: Boolean(doctorId),
  });
}

export function useBookAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bookAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
      queryClient.invalidateQueries({ queryKey: ["todays-schedules"] });
    },
  });
}

export function usePayAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: payAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
    },
  });
}

export function useMyAppointments(enabled = true) {
  return useQuery({
    queryKey: ["my-appointments"],
    queryFn: getMyAppointments,
    enabled,
  });
}

export function useSingleAppointment(appointmentId?: string) {
  return useQuery({
    queryKey: ["single-appointment", appointmentId],
    queryFn: () => getSingleAppointment(appointmentId as string),
    enabled: Boolean(appointmentId),
  });
}
