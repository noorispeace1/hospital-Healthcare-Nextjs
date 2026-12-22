"use client";

import {
  Ban,
  CheckCircle2,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Trash2,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import {
  useApproveDoctor,
  useDeleteDoctor,
  useUpdateDoctorStatus,
} from "@/hooks";
import type { DoctorItem } from "@/types/dashboard.type";

export default function DoctorReviewSheet({ doctor }: { doctor: DoctorItem }) {
  const [open, setOpen] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { mutate: reviewDoctor, isPending: isReviewing } = useApproveDoctor();
  const { mutate: toggleStatus, isPending: isUpdatingStatus } =
    useUpdateDoctorStatus();
  const { mutate: removeDoctor, isPending: isDeleting } = useDeleteDoctor();

  const isBanned = doctor.user?.status === "BLOCKED";
  const isBusy = isReviewing || isUpdatingStatus || isDeleting;

  const handleApprove = () => {
    reviewDoctor(
      { doctorId: doctor.id, verificationStatus: "APPROVED" },
      {
        onSuccess: () => {
          toast.add({
            title: "Doctor Approved",
            description: `${doctor.name} has been approved successfully. Login credentials sent to their email.`,
            type: "success",
          });
          setOpen(false);
        },
        onError: (err: any) => {
          toast.add({
            title: "Approval Failed",
            description:
              err?.data?.message || err?.message || "Failed to approve doctor.",
            type: "error",
          });
        },
      },
    );
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      toast.add({
        title: "Reason Required",
        description: "Please specify why this application is being rejected.",
        type: "error",
      });
      return;
    }

    reviewDoctor(
      {
        doctorId: doctor.id,
        verificationStatus: "REJECTED",
        rejectionReason,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Doctor Rejected",
            description: `Application for ${doctor.name} has been rejected.`,
            type: "success",
          });
          setOpen(false);
          setIsRejecting(false);
        },
        onError: (err: any) => {
          toast.add({
            title: "Rejection Failed",
            description:
              err?.data?.message || err?.message || "Failed to reject doctor.",
            type: "error",
          });
        },
      },
    );
  };

  const handleBanToggle = () => {
    const nextStatus = isBanned ? "ACTIVE" : "BLOCKED";
    toggleStatus(
      { doctorId: doctor.id, status: nextStatus },
      {
        onSuccess: () => {
          toast.add({
            title: isBanned ? "Doctor Unbanned" : "Doctor Banned",
            description: isBanned
              ? `${doctor.name}'s account has been restored to ACTIVE.`
              : `${doctor.name} has been banned and cannot log in.`,
            type: "success",
          });
        },
        onError: (err: any) => {
          toast.add({
            title: "Action Failed",
            description:
              err?.data?.message || err?.message || "Failed to update status.",
            type: "error",
          });
        },
      },
    );
  };

  const handleDelete = () => {
    removeDoctor(doctor.id, {
      onSuccess: () => {
        toast.add({
          title: "Doctor Deleted",
          description: `${doctor.name} has been permanently removed from the platform.`,
          type: "success",
        });
        setOpen(false);
      },
      onError: (err: any) => {
        toast.add({
          title: "Delete Failed",
          description:
            err?.data?.message || err?.message || "Failed to delete doctor.",
          type: "error",
        });
      },
    });
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs font-semibold"
          />
        }
      >
        Manage
      </SheetTrigger>
      <SheetContent className="overflow-y-auto max-w-lg w-full p-6 space-y-6">
        <SheetHeader>
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                doctor.verificationStatus === "APPROVED"
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : doctor.verificationStatus === "REJECTED"
                    ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                    : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
              }`}
            >
              {doctor.verificationStatus}
            </span>
            {isBanned && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-600 text-white">
                BANNED
              </span>
            )}
          </div>
          <SheetTitle className="text-xl font-bold">{doctor.name}</SheetTitle>
          <SheetDescription className="text-xs text-zinc-500">
            BMDC: <strong className="font-mono">{doctor.licenseNumber}</strong>{" "}
            • Registered {new Date(doctor.createdAt).toLocaleDateString()}
          </SheetDescription>
        </SheetHeader>

        {/* Doctor Details */}
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800">
            <div>
              <span className="text-zinc-400 block">Specialization</span>
              <strong className="text-zinc-800 dark:text-zinc-200 text-sm font-semibold">
                {doctor.specialization}
              </strong>
            </div>
            <div>
              <span className="text-zinc-400 block">Experience</span>
              <strong className="text-zinc-800 dark:text-zinc-200 text-sm font-semibold">
                {doctor.experienceYears} Years
              </strong>
            </div>
            <div>
              <span className="text-zinc-400 block">Consultation Fee</span>
              <strong className="text-zinc-800 dark:text-zinc-200 text-sm font-semibold">
                {doctor.consultationFee
                  ? `${doctor.consultationFee} BDT`
                  : "Not set"}
              </strong>
            </div>
            <div>
              <span className="text-zinc-400 block">Qualifications</span>
              <strong className="text-zinc-800 dark:text-zinc-200 text-sm font-semibold">
                {doctor.qualifications}
              </strong>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
              <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>{doctor.email}</span>
            </div>
            {doctor.contactNumber && (
              <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>{doctor.contactNumber}</span>
              </div>
            )}
            {doctor.address && (
              <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>{doctor.address}</span>
              </div>
            )}
          </div>

          {doctor.bio && (
            <div>
              <span className="font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Professional Bio:
              </span>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-800/40 p-2.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800">
                {doctor.bio}
              </p>
            </div>
          )}

          {/* Uploaded Documents */}
          <div className="space-y-2">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300 block">
              Application Documents:
            </span>
            {doctor.resume ? (
              <a
                href={doctor.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-blue-600 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>View Uploaded CV / Resume</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <span className="text-zinc-400 italic">No resume attached</span>
            )}
          </div>

          {doctor.rejectionReason && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-lg text-rose-800 dark:text-rose-300">
              <strong>Previous Rejection Reason:</strong>{" "}
              {doctor.rejectionReason}
            </div>
          )}
        </div>

        {/* Approval Controls for PENDING applications */}
        {doctor.verificationStatus === "PENDING" && (
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
              Verification Decision
            </span>
            {isRejecting ? (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  State Rejection Reason:
                </label>
                <textarea
                  className="w-full text-xs p-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:outline-blue-500"
                  rows={3}
                  placeholder="e.g. Invalid BMDC registration, missing certificates..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={isBusy}
                    onClick={handleReject}
                    className="w-full text-xs"
                  >
                    Confirm Rejection
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsRejecting(false)}
                    className="text-xs"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex gap-3">
                <Button
                  size="sm"
                  disabled={isBusy}
                  onClick={handleApprove}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve Doctor</span>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={isBusy}
                  onClick={() => setIsRejecting(true)}
                  className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold border-rose-200 flex items-center justify-center gap-1.5"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Reject</span>
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Admin / Super Admin Account Controls (Ban / Unban & Delete) */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 block">
            Admin Account Control
          </span>
          <div className="flex flex-col gap-2.5">
            <Button
              size="sm"
              variant="outline"
              disabled={isBusy}
              onClick={handleBanToggle}
              className={`w-full text-xs font-semibold flex items-center justify-center gap-1.5 ${
                isBanned
                  ? "border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                  : "border-amber-300 text-amber-700 hover:bg-amber-50 dark:hover:bg-amber-950/30"
              }`}
            >
              {isBanned ? (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Unban Doctor Account</span>
                </>
              ) : (
                <>
                  <Ban className="w-4 h-4" />
                  <span>Ban / Suspend Doctor</span>
                </>
              )}
            </Button>

            {confirmDelete ? (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 space-y-2">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  Are you sure you want to delete {doctor.name}?
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={isBusy}
                    onClick={handleDelete}
                    className="flex-1 text-xs"
                  >
                    Yes, Delete Doctor
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setConfirmDelete(false)}
                    className="text-xs"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                size="sm"
                variant="outline"
                disabled={isBusy}
                onClick={() => setConfirmDelete(true)}
                className="w-full border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Doctor</span>
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
