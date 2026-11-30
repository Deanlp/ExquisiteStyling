// ================================================================
// BOOKING SETTINGS — edit these to change what clients can book.
// Times are Cape Town time (SAST, UTC+2). Durations are in minutes.
// ================================================================

export const BOOKING = {
  utcOffsetHours: 2,          // South Africa has no daylight saving
  slotStepMinutes: 30,        // start times offered every 30 minutes
  minNoticeHours: 12,         // earliest a client can book ahead
  horizonDays: 42,            // how far ahead the calendar opens (6 weeks)
  mobileTravelMinutes: 30,    // blocked before AND after every home visit
  maxServicesPerBooking: 6,
  // Which appointment types clients can book online. Home visits ("mobile") are by special request
  // via WhatsApp; add "mobile" here to open them for online booking again.
  onlineModes: ["salon"],

  // Working hours per weekday (0 = Sunday, 1 = Monday ... 6 = Saturday). null = not offered that day.
  // "salon" = appointments at the salon, "mobile" = home visits.
  hours: {
    salon: {
      0: null,                // Sunday: closed
      1: null,                // Monday: home visits only
      2: ["09:00", "17:00"],
      3: ["09:00", "17:00"],
      4: ["09:00", "17:00"],
      5: ["09:00", "17:00"],
      6: ["09:00", "17:00"],
    },
    mobile: {
      0: null,                // Sunday: closed
      1: ["09:00", "17:00"],  // Monday: home visits day
      2: ["09:00", "17:00"],  // Tue-Sat: home visits fit around salon bookings.
      3: ["09:00", "17:00"],  //   Set these to null to offer home visits on Mondays only.
      4: ["09:00", "17:00"],
      5: ["09:00", "17:00"],
      6: ["09:00", "17:00"],
    },
  },

  // Optional: dates the salon is fully closed (public holidays, leave).
  // Single days can also be blocked from the admin page.
  closedDates: [
    "2026-12-16", "2026-12-25", "2026-12-26",
    "2027-01-01", "2027-03-21", "2027-03-22", "2027-03-26", "2027-03-29",
    "2027-04-27", "2027-05-01", "2027-06-16", "2027-08-09", "2027-08-10",
    "2027-09-24", "2027-12-16", "2027-12-25", "2027-12-27",
  ],
};

export const SERVICES = [
  // Ladies
  { id: "l-cut-blow",   cat: "Ladies", name: "Cut & Blow-Dry",            mins: 75 },
  { id: "l-wash-blow",  cat: "Ladies", name: "Wash & Blow-Dry",           mins: 45 },
  { id: "l-restyle",    cat: "Ladies", name: "Restyle",                   mins: 90 },
  { id: "l-fringe",     cat: "Ladies", name: "Fringe & Neaten",           mins: 15 },
  { id: "l-curl",       cat: "Ladies", name: "Curling & Styling",         mins: 60 },
  { id: "l-occasion",   cat: "Ladies", name: "Occasion & Up-Style",       mins: 90 },
  // Gents
  { id: "g-cut",        cat: "Gents", name: "Gents' Cut",                 mins: 30 },
  { id: "g-wash-cut",   cat: "Gents", name: "Wash, Cut & Style",          mins: 45 },
  { id: "g-fade",       cat: "Gents", name: "Clipper Cut & Fade",         mins: 45 },
  { id: "g-beard",      cat: "Gents", name: "Beard Shape & Neck Tidy",    mins: 15 },
  { id: "g-grey",       cat: "Gents", name: "Grey Blending",              mins: 45 },
  // Boys & Girls
  { id: "k-boy",        cat: "Boys & Girls", name: "Boys' Cut",           mins: 30 },
  { id: "k-girl",       cat: "Boys & Girls", name: "Girls' Cut",          mins: 30 },
  { id: "k-first",      cat: "Boys & Girls", name: "First Haircut",       mins: 30 },
  { id: "k-style",      cat: "Boys & Girls", name: "Girls' Blow-Dry & Styling", mins: 45 },
  { id: "k-teen",       cat: "Boys & Girls", name: "Teen Restyle",        mins: 45 },
  // Colour & Treatments
  { id: "c-full",       cat: "Colour & Treatments", name: "Full Colour",              mins: 120 },
  { id: "c-roots",      cat: "Colour & Treatments", name: "Root Touch-Up",            mins: 90 },
  { id: "c-highlights", cat: "Colour & Treatments", name: "Highlights & Lowlights",   mins: 150 },
  { id: "c-balayage",   cat: "Colour & Treatments", name: "Balayage & Toning",        mins: 180 },
  { id: "c-treatment",  cat: "Colour & Treatments", name: "Deep Conditioning Treatment", mins: 45 },
  { id: "c-keratin",    cat: "Colour & Treatments", name: "Smoothing & Keratin",      mins: 180 },
];
