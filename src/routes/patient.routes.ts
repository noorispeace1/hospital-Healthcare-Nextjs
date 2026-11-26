const prefix = "/patient";

export const patientRoutes = [
  {
    title: "Patient Portal",
    items: [
      {
        title: "Overview & Bookings",
        url: `${prefix}`,
      },
      {
        title: "Find Doctors",
        url: "/doctors",
      },
      {
        title: "AI Health Assistant",
        url: "/ai-assistant",
      },
    ],
  },
];
