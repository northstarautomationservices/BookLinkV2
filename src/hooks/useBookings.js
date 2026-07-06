import { useEffect, useState } from "react";

const safeParse = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch {
    return [];
  }
};

export default function useBookings() {
  const [bookings, setBookings] = useState(() =>
    safeParse("bookings")
  );

  useEffect(() => {
    const load = () => {
      setBookings(safeParse("bookings"));
    };

    // initial sync
    load();

    // listen for updates from Booking page
    window.addEventListener("bookingsUpdated", load);

    return () => {
      window.removeEventListener("bookingsUpdated", load);
    };
  }, []);

  return bookings;
}