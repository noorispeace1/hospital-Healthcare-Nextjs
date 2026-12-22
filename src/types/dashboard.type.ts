export interface AdminAnalytics {
  totalDoctors: number;
  totalPendingDoctorApplications: number;
  totalApprovedDoctors: number;
  totalRejectedDoctors: number;
  totalPatients: number;
  totalAppointments: number;
  totalCompletedAppointments: number;
  totalCancelledAppointments: number;
  totalRevenue: number;
  totalRefunded: number;
}

export interface DoctorAnalytics {
  totalSchedules: number;
  publishedSchedules: number;
  totalAppointments: number;
  upcomingAppointments: number;
  ongoingAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  totalDoctorEarnings: number;
  totalDoctorRefunded: number;
}

export interface DoctorItem {
  id: string;
  name: string;
  email: string;
  specialization: string;
  licenseNumber: string;
  qualifications: string;
  experienceYears: number;
  contactNumber?: string;
  address?: string;
  consultationFee?: number;
  bio?: string;
  resume?: string;
  additionalFiles?: { url: string; publicId: string }[];
  verificationStatus: "PENDING" | "APPROVED" | "REJECTED";
  rejectionReason?: string;
  createdAt: string;
  user?: {
    id?: string;
    status?: "ACTIVE" | "BLOCKED" | "DELETED";
    emailVerified: boolean;
    imageUrl?: string;
  };
}

export interface AppointmentItem {
  id: string;
  startDateTime: string;
  endDateTime: string;
  status: "SCHEDULED" | "CONFIRMED" | "ONGOING" | "COMPLETED" | "CANCELLED";
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
  meetingLink?: string;
  createdAt: string;
  patient?: {
    id: string;
    name: string;
    email: string;
    contactNumber?: string;
    gender?: string;
  };
  doctor?: {
    id: string;
    name: string;
    email: string;
    specialization: string;
    consultationFee?: number;
  };
  schedule?: {
    id: string;
    startDateTime: string;
    endDateTime: string;
    meetingLink?: string;
  };
}

export interface ScheduleItem {
  id: string;
  startDateTime: string;
  endDateTime: string;
  totalSlots: number;
  availableSlots: number;
  meetingLink: string;
  status: "DRAFT" | "PUBLISHED";
  isDeleted: boolean;
  createdAt: string;
  doctor?: {
    id: string;
    name: string;
    email?: string;
    specialization: string;
    consultationFee?: number;
  };
  appointments?: {
    id: string;
    status: string;
    serialNumber?: number;
    patient?: {
      id: string;
      name: string;
      email: string;
    };
  }[];
}

export interface PaymentItem {
  id: string;
  amount: number;
  status: "PAID" | "UNPAID" | "REFUNDED";
  transactionId?: string;
  createdAt: string;
  appointment?: {
    id: string;
    patient?: { name: string; email: string };
    doctor?: { name: string; specialization: string };
  };
}
