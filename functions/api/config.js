import { json, BOOKING, SERVICES, localNow, lastBookableDate } from "../../lib/booking.js";

export const onRequestGet = () =>
  json({
    services: SERVICES,
    hours: BOOKING.hours,
    closedDates: BOOKING.closedDates,
    today: localNow().date,
    lastDate: lastBookableDate(),
    maxServices: BOOKING.maxServicesPerBooking,
    travelMinutes: BOOKING.mobileTravelMinutes,
  });
