"use client";

import { useState, useEffect } from "react";
import { useGetMe, useUpdateDoctorProfile } from "@/hooks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import HealthcareLoader from "@/components/ui/HealthcareLoader";
import { User, Mail, Phone, MapPin, Award, DollarSign } from "lucide-react";

export default function DoctorProfilePage() {
  const { data: userRes, isLoading } = useGetMe();
  const { mutate: updateProfile, isPending } = useUpdateDoctorProfile();

  const user = userRes?.data;
  const doctor = user?.doctor;

  const [bio, setBio] = useState("");
  const [consultationFee, setConsultationFee] = useState<number | string>("");
  const [contactNumber, setContactNumber] = useState("");
  const [experienceYears, setExperienceYears] = useState<number | string>("");
  const [address, setAddress] = useState("");
  const [qualifications, setQualifications] = useState("");

  useEffect(() => {
    if (doctor) {
      setBio(doctor.bio || "");
      setConsultationFee(doctor.consultationFee ?? "");
      setContactNumber(doctor.contactNumber || "");
      setExperienceYears(doctor.experienceYears ?? "");
      setAddress(doctor.address || "");
      setQualifications(doctor.qualifications || "");
    }
  }, [doctor]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(
      {
        bio,
        consultationFee: consultationFee ? Number(consultationFee) : undefined,
        contactNumber,
        experienceYears: experienceYears ? Number(experienceYears) : undefined,
        address,
        qualifications,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Profile Updated",
            description: "Your clinical profile information has been updated.",
            type: "success",
          });
        },
        onError: (err: any) => {
          toast.add({
            title: "Update Failed",
            description: err?.message || "Failed to update profile.",
            type: "error",
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <HealthcareLoader
        sublabel="Clinical Profile"
        label="Loading your doctor profile..."
      />
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Doctor Clinical Profile
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage your consultation fees, qualifications, bio, and patient-facing information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-6"
      >
        {/* Readonly credential info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 text-xs">
          <div>
            <span className="text-zinc-400 block">Doctor Full Name</span>
            <strong className="text-sm text-zinc-900 dark:text-zinc-100">{user?.name}</strong>
          </div>
          <div>
            <span className="text-zinc-400 block">Registered Email</span>
            <strong className="text-sm text-zinc-900 dark:text-zinc-100">{user?.email}</strong>
          </div>
          <div>
            <span className="text-zinc-400 block">Specialization</span>
            <strong className="text-sm text-zinc-900 dark:text-zinc-100">
              {doctor?.specialization || "General Medicine"}
            </strong>
          </div>
          <div>
            <span className="text-zinc-400 block">BMDC License Number</span>
            <strong className="text-sm font-mono text-zinc-900 dark:text-zinc-100">
              {doctor?.licenseNumber || "N/A"}
            </strong>
          </div>
        </div>

        {/* Editable Fields */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Consultation Fee (BDT)
              </label>
              <Input
                type="number"
                min={0}
                placeholder="e.g. 1500"
                value={consultationFee}
                onChange={(e) => setConsultationFee(e.target.value)}
                className="text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Years of Experience
              </label>
              <Input
                type="number"
                min={0}
                placeholder="e.g. 10"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Contact Phone Number
              </label>
              <Input
                type="text"
                placeholder="017xxxxxxxx"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                Clinic / Chamber Address
              </label>
              <Input
                type="text"
                placeholder="Dhanmondi, Dhaka"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Qualifications & Degrees
            </label>
            <Input
              type="text"
              placeholder="MBBS, FCPS, MD"
              value={qualifications}
              onChange={(e) => setQualifications(e.target.value)}
              className="text-xs"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
              Professional Bio & Clinical Focus
            </label>
            <textarea
              rows={4}
              placeholder="Brief summary of your clinical background and treatment approach..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full text-xs p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent focus:outline-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            disabled={isPending}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
          >
            {isPending ? "Saving changes..." : "Update Profile"}
          </Button>
        </div>
      </form>
    </div>
  );
}
