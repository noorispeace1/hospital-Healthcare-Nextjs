"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  Camera,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  User as UserIcon,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import {
  useChangePassword,
  useDeleteAccount,
  useGetMe,
  useMyAppointments,
  useUpdateProfile,
  useUploadProfileImage,
} from "@/hooks";

export default function UserProfilePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: userRes, isLoading: isUserLoading } = useGetMe();
  const user = userRes?.data;
  const role = user?.role;

  const { data: myAppointmentsRes } = useMyAppointments(Boolean(user));
  const myAppointments = myAppointmentsRes?.data || [];
  const bookedCount = myAppointments.length;

  const { mutate: updateProfile, isPending: isUpdatingProfile } =
    useUpdateProfile();
  const { mutate: uploadImage, isPending: isUploadingImage } =
    useUploadProfileImage();
  const { mutate: changePass, isPending: isChangingPass } = useChangePassword();
  const { mutate: deleteAcc, isPending: isDeletingAcc } = useDeleteAccount();

  // Active tab state
  const [activeTab, setActiveTab] = useState<"general" | "security" | "danger">(
    "general",
  );

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");

  // Password change state
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState("");

  // Image preview
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Populate data
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setContactNumber(
        user.patient?.contactNumber || user.doctor?.contactNumber || "",
      );
      setAddress(user.patient?.address || user.doctor?.address || "");
      setImagePreview(user.imageUrl || null);
    }
  }, [user]);

  // Handle Photo selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "Invalid File",
        description: "Please select an image file (PNG, JPG, WEBP).",
        type: "error",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.add({
        title: "File Too Large",
        description: "Image size must be less than 5MB.",
        type: "error",
      });
      return;
    }

    const localUrl = URL.createObjectURL(file);
    setImagePreview(localUrl);

    // Upload to server
    const formData = new FormData();
    formData.append("profileImage", file);

    uploadImage(formData, {
      onSuccess: () => {
        toast.add({
          title: "Profile Photo Updated",
          description: "Your new profile avatar is live.",
          type: "success",
        });
      },
      onError: (err: { data?: { message?: string }; message?: string }) => {
        toast.add({
          title: "Upload Failed",
          description:
            err?.data?.message || err?.message || "Could not upload image.",
          type: "error",
        });
      },
    });
  };

  // Handle Profile Update (Rename, Gmail change, Contact info)
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.add({
        title: "Name Required",
        description: "Please enter your name.",
        type: "error",
      });
      return;
    }

    if (!email.trim()) {
      toast.add({
        title: "Email Required",
        description: "Please enter a valid email address.",
        type: "error",
      });
      return;
    }

    updateProfile(
      {
        name: name.trim(),
        email: email.trim(),
        contactNumber: contactNumber.trim() || undefined,
        address: address.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Profile Updated",
            description: "Your profile details have been successfully saved.",
            type: "success",
          });
        },
        onError: (err: { data?: { message?: string }; message?: string }) => {
          toast.add({
            title: "Update Failed",
            description:
              err?.data?.message || err?.message || "Failed to update profile.",
            type: "error",
          });
        },
      },
    );
  };

  // Handle Password Change
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      toast.add({
        title: "Weak Password",
        description: "New password must be at least 6 characters long.",
        type: "error",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.add({
        title: "Password Mismatch",
        description: "New password and confirmation do not match.",
        type: "error",
      });
      return;
    }

    changePass(
      {
        oldPassword: oldPassword || undefined,
        newPassword,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Password Changed",
            description: "Your password has been securely updated.",
            type: "success",
          });
          setOldPassword("");
          setNewPassword("");
          setConfirmPassword("");
        },
        onError: (err: { data?: { message?: string }; message?: string }) => {
          toast.add({
            title: "Change Failed",
            description:
              err?.data?.message ||
              err?.message ||
              "Failed to change password.",
            type: "error",
          });
        },
      },
    );
  };

  // Handle Account Deletion
  const handleDeleteAccount = () => {
    if (deleteConfirmationText !== "DELETE") {
      toast.add({
        title: "Confirmation Required",
        description: 'Please type "DELETE" to confirm account termination.',
        type: "error",
      });
      return;
    }

    deleteAcc(undefined, {
      onSuccess: () => {
        toast.add({
          title: "Account Deleted",
          description: "Your account has been deleted.",
          type: "success",
        });
        queryClient.clear();
        setIsDeleteModalOpen(false);
        router.push("/");
        router.refresh();
      },
      onError: (err: { data?: { message?: string }; message?: string }) => {
        toast.add({
          title: "Deletion Failed",
          description:
            err?.data?.message || err?.message || "Failed to delete account.",
          type: "error",
        });
      },
    });
  };

  if (isUserLoading) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center space-y-3 bg-[#f8fafc] dark:bg-zinc-950">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <p className="text-xs text-slate-500 font-medium">
          Loading user profile...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#f8fafc] dark:bg-zinc-950">
        <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-8 text-center space-y-4 shadow-xs">
          <div className="w-14 h-14 mx-auto rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
            <UserIcon className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Login Required
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Please log in to manage your account details, photo, and
            preferences.
          </p>
          <Link
            href="/login?redirect=/profile"
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
          >
            <span>Login to Your Account</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const userInitials = (user.name || user.email || "U")
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Verified Member";

  return (
    <div className="w-full min-h-screen bg-[#f8fafc] dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 pb-20">
      {/* 1. Profile Hero Banner */}
      <section className="bg-white dark:bg-zinc-900 border-b border-slate-200/80 dark:border-zinc-800 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {/* Avatar & User Core Info */}
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Photo Container with Live Hover Camera Icon */}
              <button
                type="button"
                className="relative group cursor-pointer text-left p-0 border-0 bg-transparent inline-block"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Change profile photo"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/png, image/jpeg, image/webp"
                  className="hidden"
                />
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-600 text-white font-black text-2xl flex items-center justify-center border-3 border-white dark:border-zinc-800 shadow-md">
                  {imagePreview ? (
                    // biome-ignore lint/a11y/useAltText: profile photo
                    // biome-ignore lint/performance/noImgElement: user dynamic profile photo
                    <img
                      src={imagePreview}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{userInitials}</span>
                  )}

                  {/* Upload Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-semibold">
                    {isUploadingImage ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Camera className="w-5 h-5 mb-0.5" />
                        <span>Change</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Camera Badge Bottom Right */}
                <span
                  title="Upload New Profile Photo"
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-xs border-2 border-white dark:border-zinc-900 transition-all group-active:scale-90"
                >
                  <Camera className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* Names and Badges */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {user.name}
                  </h1>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {role}
                  </span>
                  {user.emailVerified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{user.email}</span>
                </p>

                <p className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Member since {memberSince}</span>
                </p>
              </div>
            </div>

            {/* Quick Link Shortcut */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {role === "PATIENT" ? (
                <Link
                  href="/appointments"
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors inline-flex items-center justify-center gap-2"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>My Booked Appointments ({bookedCount})</span>
                </Link>
              ) : role === "DOCTOR" ? (
                <Link
                  href="/doctor"
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors inline-flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Doctor Consultation Portal</span>
                </Link>
              ) : (
                <Link
                  href="/admin"
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors inline-flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Admin Management Portal</span>
                </Link>
              )}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 pt-6 border-t border-slate-100 dark:border-zinc-800/80 mt-6 overflow-x-auto text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab("general")}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "general"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-700"
              }`}
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>Personal Details & Photo</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("security")}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "security"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-700"
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Change Password</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("danger")}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "danger"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 hover:bg-rose-100"
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Account</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Main Content Form Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Tab 1: General Details Form (Rename, Email change, Contact details) */}
        {activeTab === "general" && (
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Personal Profile & Contact Info
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Update your account name, registered email address, and patient
                contact information.
              </p>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-5">
              {/* Profile Photo Upload Row */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-850 border border-slate-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold flex items-center justify-center flex-shrink-0">
                    {imagePreview ? (
                      // biome-ignore lint/a11y/useAltText: profile photo
                      // biome-ignore lint/performance/noImgElement: user dynamic profile photo
                      <img
                        src={imagePreview}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      userInitials
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200">
                      Profile Picture
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      PNG, JPG, or WEBP up to 5MB. Cloudinary synchronized.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingImage}
                  className="px-4 py-2 bg-white dark:bg-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs font-bold rounded-xl border border-slate-200 dark:border-zinc-700 transition-colors inline-flex items-center justify-center gap-1.5 shadow-2xs self-start sm:self-auto cursor-pointer"
                >
                  {isUploadingImage ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isUploadingImage ? "Uploading..." : "Upload New Photo"}
                  </span>
                </button>
              </div>

              {/* Name & Email Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="fullName"
                    className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>Full Name</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="emailAddress"
                    className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-600" />
                    <span>Email Address (Gmail / Login)</span>
                  </label>
                  <input
                    id="emailAddress"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Contact Number & Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contactNumber"
                    className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span>Contact Number (Phone / Mobile)</span>
                  </label>
                  <input
                    id="contactNumber"
                    type="text"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="+880 1XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="userAddress"
                    className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    <span>Address / City</span>
                  </label>
                  <input
                    id="userAddress"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. Dhaka, Bangladesh"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isUpdatingProfile ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>
                    {isUpdatingProfile
                      ? "Saving Changes..."
                      : "Save Profile Changes"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 2: Security & Change Password */}
        {activeTab === "security" && (
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Change Account Password
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Ensure your account is protected with a secure password of at
                least 6 characters.
              </p>
            </div>

            <form
              onSubmit={handlePasswordSubmit}
              className="space-y-4 max-w-xl"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="oldPasswordInput"
                  className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5 text-blue-600" />
                  <span>Current Password</span>
                </label>
                <div className="relative">
                  <input
                    id="oldPasswordInput"
                    type={showOldPass ? "text" : "password"}
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full px-3.5 py-2.5 pr-10 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPass(!showOldPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showOldPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="newPasswordInput"
                  className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                >
                  <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                  <span>New Password</span>
                </label>
                <div className="relative">
                  <input
                    id="newPasswordInput"
                    type={showNewPass ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    placeholder="At least 6 characters"
                    className="w-full px-3.5 py-2.5 pr-10 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPass(!showNewPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showNewPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="confirmPasswordInput"
                  className="text-xs font-bold text-slate-700 dark:text-zinc-300 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Confirm New Password</span>
                </label>
                <input
                  id="confirmPasswordInput"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Repeat new password"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isChangingPass}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isChangingPass ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <KeyRound className="w-4 h-4" />
                  )}
                  <span>
                    {isChangingPass
                      ? "Updating Password..."
                      : "Update Password"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 3: Danger Zone (Account Deletion) */}
        {activeTab === "danger" && (
          <div className="bg-white dark:bg-zinc-900 border border-rose-200 dark:border-rose-900/60 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center flex-shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-bold text-rose-700 dark:text-rose-400">
                  Delete Your Healthcare Account
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                  Once your account is deleted, your medical profile, booking
                  history, and active sessions will be permanently deactivated.
                  This action cannot be reversed.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/40 text-xs text-rose-800 dark:text-rose-300">
              <strong>Warning:</strong> You will be immediately logged out and
              your verified patient or doctor profile will no longer be
              accessible.
            </div>

            <div>
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(true)}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Request Account Deletion</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* 3. Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <AlertTriangle className="w-5 h-5" />
                <span>Confirm Permanent Deletion</span>
              </div>
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
              This will permanently delete the account for{" "}
              <strong>{user.email}</strong>. To proceed, please type{" "}
              <strong className="text-rose-600 font-mono">DELETE</strong> below:
            </p>

            <input
              type="text"
              value={deleteConfirmationText}
              onChange={(e) => setDeleteConfirmationText(e.target.value)}
              placeholder='Type "DELETE"'
              className="w-full px-3.5 py-2 border border-slate-300 dark:border-zinc-700 rounded-xl text-xs bg-slate-50 dark:bg-zinc-800 font-mono text-center tracking-wider focus:outline-none focus:ring-2 focus:ring-rose-600"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setDeleteConfirmationText("");
                }}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleteConfirmationText !== "DELETE" || isDeletingAcc}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white disabled:opacity-40 transition-colors inline-flex items-center gap-1.5"
              >
                {isDeletingAcc && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                )}
                <span>Delete Account</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
