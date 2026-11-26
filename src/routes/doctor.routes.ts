const prefix = "/doctor";

export const doctorRoutes = [
  {
    title: "Practice Overview",
    items: [
      {
        title: "Dashboard",
        url: `${prefix}`,
      },
    ],
  },
  {
    title: "Patient Consultations",
    items: [
      {
        title: "Appointments",
        url: `${prefix}/appointments`,
      },
    ],
  },
  {
    title: "Time & Availability",
    items: [
      {
        title: "My Schedules",
        url: `${prefix}/schedules`,
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        title: "My Profile",
        url: `${prefix}/profile`,
      },
    ],
  },
];
