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

// Prices in rand (from the salon price list). "mins" = time blocked in the diary.
// Prices may vary depending on hair length, density and product usage.
export const SERVICES = [
  // Cuts & Blow-Dry
  { id: "cut-ladies",       cat: "Cuts & Blow-Dry", name: "Ladies Cut",                 mins: 45,  price: 385 },
  { id: "cut-ladies-blow",  cat: "Cuts & Blow-Dry", name: "Ladies Cut & Blow-Dry",      mins: 75,  price: 605 },
  { id: "blowdry",          cat: "Cuts & Blow-Dry", name: "Blow-Dry (incl. flat iron)", mins: 45,  price: 275 },
  { id: "cut-gents",        cat: "Cuts & Blow-Dry", name: "Gents Haircut",              mins: 30,  price: 290 },
  { id: "cut-kids",         cat: "Cuts & Blow-Dry", name: "Kiddies Cut",                mins: 30,  price: 220 },
  // Colour
  { id: "col-roots",        cat: "Colour", name: "Root Tint",                 mins: 90,  price: 825 },
  { id: "col-full",         cat: "Colour", name: "Full Colour (roots to ends)", mins: 120, price: 935 },
  { id: "col-tpanel",       cat: "Colour", name: "T-Panel Foils (10–15)",     mins: 75,  price: 495 },
  { id: "col-toner",        cat: "Colour", name: "Toner",                     mins: 30,  price: 400 },
  { id: "col-half-hl",      cat: "Colour", name: "Half Head Highlights",      mins: 120, price: 950 },
  { id: "col-full-hl",      cat: "Colour", name: "Full Head Highlights",      mins: 150, price: 1210 },
  { id: "col-half-bal",     cat: "Colour", name: "Half Head Balayage",        mins: 150, price: 1100 },
  { id: "col-full-bal",     cat: "Colour", name: "Full Head Balayage",        mins: 180, price: 1485 },
  // Treatments
  { id: "tr-basin",         cat: "Treatments", name: "In-Salon Basin Treatment",       mins: 30,  price: 250 },
  { id: "tr-nano-s",        cat: "Treatments", name: "Nanoplastia – Short hair",       mins: 150, price: 950 },
  { id: "tr-nano-m",        cat: "Treatments", name: "Nanoplastia – Medium hair",      mins: 180, price: 1155 },
  { id: "tr-nano-l",        cat: "Treatments", name: "Nanoplastia – Long hair",        mins: 210, price: 1375 },
  { id: "tr-braz-s",        cat: "Treatments", name: "Brazilian Treatment – Short hair",  mins: 150, price: 1155 },
  { id: "tr-braz-m",        cat: "Treatments", name: "Brazilian Treatment – Medium hair", mins: 180, price: 1375 },
  { id: "tr-braz-l",        cat: "Treatments", name: "Brazilian Treatment – Long hair",   mins: 210, price: 1595 },
  { id: "tr-botox-s",       cat: "Treatments", name: "Botox Treatment – Short hair",   mins: 120, price: 650 },
  { id: "tr-botox-m",       cat: "Treatments", name: "Botox Treatment – Medium hair",  mins: 150, price: 850 },
  { id: "tr-botox-l",       cat: "Treatments", name: "Botox Treatment – Long hair",    mins: 180, price: 1050 },
];
