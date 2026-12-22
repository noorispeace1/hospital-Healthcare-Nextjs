import {
  approveDoctor,
  createSchedule,
  deleteDoctor,
  deleteSchedule,
  getAdminAnalytics,
  getAllAppointments,
  getAllDoctors,
  getAllPayments,
  getAllSchedules,
  getDoctorAnalytics,
  getDoctorAppointments,
  getMySchedules,
  publishSchedule,
  updateAppointmentStatus,
  updateDoctorProfile,
  updateDoctorStatus,
} from "@/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Admin Hooks
export function useAdminAnalytics() {
  return useQuery({
    queryKey: ["admin-analytics"],
    queryFn: getAdminAnalytics,
  });
}

export function useAllDoctors(params?: {
  verificationStatus?: string;
  page?: number;
  limit?: number;
  searchTerm?: string;
}) {
  return useQuery({
    queryKey: ["admin-doctors", params],
    queryFn: () => getAllDoctors(params),
  });
}

export function useApproveDoctor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: approveDoctor,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-doctors"] });
      queryClient.invalidateQueries({ queryKey: ["admin-analytics"] });
    },
  });
}

export function useUpdateDoctorStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateDoctorStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-doctors"] });
      queryClient.invalidateQueries({ queryKey: ["admin-analytics"] });
    },
  });
}

export function useDeleteDoctor() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteDoctor,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-doctors"] });
      queryClient.invalidateQueries({ queryKey: ["admin-analytics"] });
    },
  });
}

export function useAllAppointments(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  return useQuery({
    queryKey: ["admin-appointments", params],
    queryFn: () => getAllAppointments(params),
  });
}

export function useAllPayments(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: ["admin-payments", params],
    queryFn: () => getAllPayments(params),
  });
}

export function useAllSchedules(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: ["admin-schedules", params],
    queryFn: () => getAllSchedules(params),
  });
}

// Doctor Hooks
export function useDoctorAnalytics() {
  return useQuery({
    queryKey: ["doctor-analytics"],
    queryFn: getDoctorAnalytics,
  });
}

export function useDoctorAppointments() {
  return useQuery({
    queryKey: ["doctor-appointments"],
    queryFn: getDoctorAppointments,
  });
}

export function useUpdateAppointmentStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAppointmentStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctor-appointments"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-analytics"] });
    },
  });
}

export function useMySchedules() {
  return useQuery({
    queryKey: ["my-schedules"],
    queryFn: getMySchedules,
  });
}

export function useCreateSchedule() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-schedules"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-analytics"] });
    },
  });
}

export function usePublishSchedule() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: publishSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-schedules"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-analytics"] });
    },
  });
}

export function useDeleteSchedule() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-schedules"] });
      queryClient.invalidateQueries({ queryKey: ["doctor-analytics"] });
    },
  });
}

export function useUpdateDoctorProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateDoctorProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}
