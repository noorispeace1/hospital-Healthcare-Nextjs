"use client";

import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Plus,
  Sparkles,
  Trash2,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import HealthcareLoader from "@/components/ui/HealthcareLoader";
import {
  useCreateSchedule,
  useDeleteSchedule,
  useMySchedules,
  usePublishSchedule,
} from "@/hooks";

function formatDateInput(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function getDefaultStartTime() {
  const nextHour = new Date(Date.now() + 60 * 60 * 1000);
  const hour = Math.min(nextHour.getHours(), 22);
  return `${String(hour).padStart(2, "0")}:00`;
}

const TIME_PRESETS = [
  { label: "09:00 AM", value: "09:00" },
  { label: "11:00 AM", value: "11:00" },
  { label: "02:00 PM", value: "14:00" },
  { label: "04:00 PM", value: "16:00" },
  { label: "06:00 PM", value: "18:00" },
  { label: "08:00 PM", value: "20:00" },
];

const DURATION_PRESETS = [
  { label: "1 Hour", hours: 1, slots: 3 },
  { label: "2 Hours", hours: 2, slots: 6 },
  { label: "3 Hours", hours: 3, slots: 9 },
  { label: "4 Hours", hours: 4, slots: 12 },
];

export default function DoctorSchedulesPage() {
  const { data: schedulesRes, isLoading } = useMySchedules();
  const { mutateAsync: createSlotAsync, isPending: isCreating } =
    useCreateSchedule();
  const { mutateAsync: publishSlotAsync, isPending: isPublishing } =
    usePublishSchedule();
  const { mutate: deleteSlot, isPending: isDeleting } = useDeleteSchedule();

  const [showCreateForm, setShowCreateForm] = useState(true);
  const [selectedDate, setSelectedDate] = useState(() =>
    formatDateInput(new Date()),
  );
  const [startTime, setStartTime] = useState(() => getDefaultStartTime());
  const [durationHours, setDurationHours] = useState(2);
  const [meetingLink, setMeetingLink] = useState("https://meet.google.com/new");
  const [autoPublish, setAutoPublish] = useState(true);

  const schedules = schedulesRes?.data || [];

  const totalSlotCapacity = schedules.reduce(
    (sum, s) => sum + (s.totalSlots || 0),
    0,
  );
  const totalPatientsJoined = schedules.reduce(
    (sum, s) => sum + Math.max(0, (s.totalSlots || 0) - (s.availableSlots || 0)),
    0,
  );
  const totalRemaining = schedules.reduce(
    (sum, s) => sum + (s.availableSlots || 0),
    0,
  );
  const publishedCount = schedules.filter(
    (s) => s.status === "PUBLISHED",
  ).length;

  // Compute start & end Date objects cleanly on the same day
  const computeRange = () => {
    const start = new Date(`${selectedDate}T${startTime}:00`);
    const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);
    // Clamp end to 23:59 of the same day so backend isSameDay check always passes
    const maxEnd = new Date(`${selectedDate}T23:59:00`);
    const finalEnd = end > maxEnd ? maxEnd : end;
    const mins = Math.max(
      0,
      Math.floor((finalEnd.getTime() - start.getTime()) / 60000),
    );
    const calculatedSlots = Math.floor(mins / 20);
    return { start, end: finalEnd, calculatedSlots };
  };

  const { start: previewStart, end: previewEnd, calculatedSlots } =
    computeRange();

  const setDateOffset = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setSelectedDate(formatDateInput(d));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (calculatedSlots < 1) {
      toast.add({
        title: "Invalid Time Window",
        description:
          "Please pick an earlier start time so at least one 20-minute slot fits on this date.",
        type: "error",
      });
      return;
    }

    try {
      const createdRes = await createSlotAsync({
        startDateTime: previewStart.toISOString(),
        endDateTime: previewEnd.toISOString(),
        meetingLink: meetingLink.trim(),
      });

      const createdId = createdRes?.data?.id;

      if (autoPublish && createdId) {
        await publishSlotAsync(createdId);
        toast.add({
          title: "Schedule Created & Published!",
          description:
            "Your booking slot is now LIVE on the patient schedule page.",
          type: "success",
        });
      } else {
        toast.add({
          title: "Draft Schedule Created",
          description:
            "Click Publish whenever you want patients to book this slot.",
          type: "success",
        });
      }
    } catch (err: any) {
      const message =
        err?.data?.message ||
        err?.response?._data?.message ||
        err?.message ||
        "Failed to create schedule slot.";
      toast.add({
        title: "Could Not Create Schedule",
        description: message,
        type: "error",
      });
    }
  };

  const handlePublish = async (scheduleId: string) => {
    try {
      await publishSlotAsync(scheduleId);
      toast.add({
        title: "Schedule Published!",
        description: "Slot is now live and visible to patients as a card.",
        type: "success",
      });
    } catch (err: any) {
      toast.add({
        title: "Publish Failed",
        description: err?.data?.message || err?.message || "Failed to publish.",
        type: "error",
      });
    }
  };

  const handleDelete = (scheduleId: string) => {
    deleteSlot(scheduleId, {
      onSuccess: () => {
        toast.add({
          title: "Schedule Deleted",
          description: "Schedule removed successfully.",
          type: "success",
        });
      },
      onError: (err: any) => {
        toast.add({
          title: "Delete Failed",
          description:
            err?.data?.message || err?.message || "Cannot delete schedule.",
          type: "error",
        });
      },
    });
  };

  const isBusy = isCreating || isPublishing;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            My Availability Schedules
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Create &amp; publish consultation slots in 1 click — they appear
            instantly as booking cards for patients.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link href="/slots" target="_blank">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1.5 text-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Patient Slot Page</span>
            </Button>
          </Link>
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>{showCreateForm ? "Hide Creator" : "Add Schedule Slot"}</span>
          </Button>
        </div>
      </div>

      {/* Doctor Slot & Patient Join Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Total Schedules</span>
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {schedules.length}
          </div>
          <p className="text-[11px] text-zinc-500">
            Published Live: <strong>{publishedCount}</strong>
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Total Slots Added</span>
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {totalSlotCapacity}
          </div>
          <p className="text-[11px] text-zinc-500">20 min per patient slot</p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Patients Joined</span>
            <Users className="w-4 h-4 text-[#E2136E]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#E2136E]">
            {totalPatientsJoined}
          </div>
          <p className="text-[11px] text-zinc-500">Confirmed paid bookings</p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Remaining Slots</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-600">
            {totalRemaining}
          </div>
          <p className="text-[11px] text-zinc-500">Available for patients</p>
        </div>
      </div>

      {/* Super-Easy Schedule Creator */}
      {showCreateForm && (
        <form
          onSubmit={handleCreate}
          className="p-6 rounded-2xl border border-blue-200 dark:border-blue-900/70 bg-white dark:bg-zinc-900 shadow-xs space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <h2 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                Quick Schedule Creator
              </h2>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300">
              Preview:{" "}
              {previewStart.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              –{" "}
              {previewEnd.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              ({calculatedSlots} patient slots)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Step 1: Date */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                1. Select Date
              </label>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setDateOffset(0)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold border cursor-pointer transition-all ${
                    selectedDate === formatDateInput(new Date())
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setDateOffset(1)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold border cursor-pointer transition-all ${
                    selectedDate ===
                    formatDateInput(new Date(Date.now() + 86400000))
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700"
                  }`}
                >
                  Tomorrow
                </button>
              </div>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
                className="text-xs h-9"
              />
            </div>

            {/* Step 2: Start Time */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                2. Start Time
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {TIME_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setStartTime(preset.value)}
                    className={`py-1 px-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-all ${
                      startTime === preset.value
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-blue-400"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <Input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                className="text-xs h-9"
              />
            </div>

            {/* Step 3: Duration (auto-calculates slots) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                3. Session Duration
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {DURATION_PRESETS.map((d) => (
                  <button
                    key={d.hours}
                    type="button"
                    onClick={() => setDurationHours(d.hours)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold border cursor-pointer transition-all text-left ${
                      durationHours === d.hours
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-blue-400"
                    }`}
                  >
                    <div>{d.label}</div>
                    <div
                      className={`text-[10px] ${durationHours === d.hours ? "text-blue-100" : "text-zinc-400"}`}
                    >
                      {d.slots} patient slots
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Meeting Link & Auto-Publish */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                4. Video Meeting Link
              </label>
              <Input
                type="url"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder="https://meet.google.com/..."
                required
                className="text-xs h-9"
              />
              <label className="flex items-start gap-2 pt-2 text-xs text-zinc-600 dark:text-zinc-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoPublish}
                  onChange={(e) => setAutoPublish(e.target.checked)}
                  className="mt-0.5 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                />
                <span>
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    Publish immediately
                  </strong>{" "}
                  so patients see &amp; book this card right away
                </span>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <Button
              type="submit"
              disabled={isBusy}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs px-5 h-10 rounded-xl shadow-sm cursor-pointer"
            >
              {isBusy
                ? "Saving & Publishing..."
                : autoPublish
                  ? `Create & Publish (${calculatedSlots} Slots)`
                  : `Save Draft (${calculatedSlots} Slots)`}
            </Button>
          </div>
        </form>
      )}

      {/* Schedules Table */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xs">
        <div className="overflow-x-auto">
          {isLoading ? (
            <HealthcareLoader compact label="Loading your schedules..." />
          ) : schedules.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">
              No schedules created yet. Use the Quick Schedule Creator above to
              publish your first slot!
            </div>
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Date &amp; Start</th>
                  <th className="py-3 px-4">End Time</th>
                  <th className="py-3 px-4">Patients Joined / Left</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Meeting Room</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {schedules.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40"
                  >
                    <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                      <div>
                        {new Date(item.startDateTime).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-zinc-400">
                        {new Date(item.startDateTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-zinc-600 dark:text-zinc-400">
                      <div>
                        {new Date(item.endDateTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {(() => {
                        const joined = Math.max(
                          0,
                          (item.totalSlots || 0) - (item.availableSlots || 0),
                        );
                        const pct =
                          item.totalSlots > 0
                            ? Math.round((joined / item.totalSlots) * 100)
                            : 0;
                        return (
                          <div className="space-y-1 min-w-[140px]">
                            <div className="flex justify-between font-semibold">
                              <span className="text-[#E2136E]">
                                {joined} Joined
                              </span>
                              <span className="text-zinc-500">
                                {item.availableSlots}/{item.totalSlots} Left
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-blue-600 to-[#E2136E]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                          item.status === "PUBLISHED"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {item.meetingLink ? (
                        <a
                          href={item.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:underline flex items-center gap-1"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Link</span>
                        </a>
                      ) : (
                        "None"
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {item.status === "DRAFT" && (
                          <Button
                            size="sm"
                            disabled={isPublishing}
                            onClick={() => handlePublish(item.id)}
                            className="h-7 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            Publish
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isDeleting}
                          onClick={() => handleDelete(item.id)}
                          className="h-7 text-xs text-rose-600 hover:bg-rose-50 border-rose-200"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
