const prefix = "/admin";

export const adminRoutes = [
  {
    title: "Overview & Analytics",
    items: [
      {
        title: "Overview",
        url: `${prefix}`,
      },
    ],
  },
  {
    title: "Doctor Management",
    items: [
      {
        title: "Doctor Approval",
        url: `${prefix}/approve-doctor`,
      },
      {
        title: "All Doctors",
        url: `${prefix}/doctors`,
      },
    ],
  },
  {
    title: "Hospital Operations",
    items: [
      {
        title: "Appointments",
        url: `${prefix}/appointments`,
      },
      {
        title: "Transactions",
        url: `${prefix}/payments`,
      },
      {
        title: "Doctor Schedules",
        url: `${prefix}/schedules`,
      },
    ],
  },
];
