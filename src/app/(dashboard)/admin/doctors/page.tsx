"use client";

import { Ban, Search, ShieldCheck, Trash2 } from "lucide-react";
import { useState } from "react";
import DoctorReviewSheet from "@/components/modules/doctor-approval/doctor-review-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import HealthcareLoader from "@/components/ui/HealthcareLoader";
import { toast } from "@/components/ui/toast";
import {
  useAllDoctors,
  useDeleteDoctor,
  useUpdateDoctorStatus,
} from "@/hooks";

export default function AdminDoctorsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: doctorsRes, isLoading } = useAllDoctors({
    searchTerm: searchTerm.trim() || undefined,
    limit: 50,
  });
  const { mutate: toggleStatus, isPending: isUpdatingStatus } =
    useUpdateDoctorStatus();
  const { mutate: removeDoctor, isPending: isDeleting } = useDeleteDoctor();

  const doctors = doctorsRes?.data || [];

  const handleQuickBanToggle = (doctorId: string, name: string, isBanned: boolean) => {
    toggleStatus(
      { doctorId, status: isBanned ? "ACTIVE" : "BLOCKED" },
      {
        onSuccess: () => {
          toast.add({
            title: isBanned ? "Doctor Unbanned" : "Doctor Banned",
            description: isBanned
              ? `${name} is now ACTIVE.`
              : `${name} has been BANNED.`,
            type: "success",
          });
        },
        onError: (err: any) => {
          toast.add({
            title: "Action Failed",
            description: err?.data?.message || err?.message || "Update failed.",
            type: "error",
          });
        },
      },
    );
  };

  const handleQuickDelete = (doctorId: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;
    removeDoctor(doctorId, {
      onSuccess: () => {
        toast.add({
          title: "Doctor Deleted",
          description: `${name} has been removed from the platform.`,
          type: "success",
        });
      },
      onError: (err: any) => {
        toast.add({
          title: "Delete Failed",
          description: err?.data?.message || err?.message || "Delete failed.",
          type: "error",
        });
      },
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Doctors Directory &amp; Full Control
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Approve, review, ban/unban, or delete doctors across the platform.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by doctor name, specialty, or license..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-xs h-9"
          />
        </div>
        <div className="text-xs text-zinc-500 font-semibold">
          Total Doctors: {doctors.length}
        </div>
      </div>

      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xs">
        <div className="overflow-x-auto">
          {isLoading ? (
            <HealthcareLoader compact label="Loading doctors directory..." />
          ) : doctors.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">
              No doctors found.
            </div>
          ) : (
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Doctor</th>
                  <th className="py-3 px-4">Specialization</th>
                  <th className="py-3 px-4">License / Fee</th>
                  <th className="py-3 px-4">Verification</th>
                  <th className="py-3 px-4">Account</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {doctors.map((doctor) => {
                  const isBanned = doctor.user?.status === "BLOCKED";
                  return (
                    <tr
                      key={doctor.id}
                      className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40"
                    >
                      <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                        <div>{doctor.name}</div>
                        <div className="text-xs text-zinc-400">
                          {doctor.email}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {doctor.specialization}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <div className="font-mono">{doctor.licenseNumber}</div>
                        <div className="font-semibold text-zinc-600 dark:text-zinc-400">
                          {doctor.consultationFee
                            ? `৳${doctor.consultationFee} BDT`
                            : "Fee not set"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                            doctor.verificationStatus === "APPROVED"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                              : doctor.verificationStatus === "REJECTED"
                                ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                                : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                          }`}
                        >
                          {doctor.verificationStatus}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                            isBanned
                              ? "bg-rose-600 text-white"
                              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                          }`}
                        >
                          {isBanned ? "BANNED" : "ACTIVE"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <DoctorReviewSheet doctor={doctor} />
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isUpdatingStatus}
                            onClick={() =>
                              handleQuickBanToggle(
                                doctor.id,
                                doctor.name,
                                isBanned,
                              )
                            }
                            title={isBanned ? "Unban Doctor" : "Ban Doctor"}
                            className={`h-8 px-2.5 text-xs font-semibold ${
                              isBanned
                                ? "text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                                : "text-amber-600 border-amber-200 hover:bg-amber-50"
                            }`}
                          >
                            {isBanned ? (
                              <>
                                <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                                Unban
                              </>
                            ) : (
                              <>
                                <Ban className="w-3.5 h-3.5 mr-1" />
                                Ban
                              </>
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isDeleting}
                            onClick={() =>
                              handleQuickDelete(doctor.id, doctor.name)
                            }
                            title="Delete Doctor"
                            className="h-8 px-2 text-rose-600 border-rose-200 hover:bg-rose-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
