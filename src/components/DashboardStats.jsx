import { useEffect, useMemo, useState } from "react";
import RevenueChart from "./RevenueChart";
import StatCard from "./StatCard";

const safeParse = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch {
    return [];
  }
};

export default function DashboardStats() {
  const [bookings, setBookings] = useState([]);

  // 🔥 EVENT DRIVEN LOAD
  useEffect(() => {
    const load = () => {
      const data = safeParse("bookings");
      setBookings(Array.isArray(data) ? data : []);
    };

    load();

    window.addEventListener("bookingsUpdated", load);

    return () => {
      window.removeEventListener("bookingsUpdated", load);
    };
  }, []);

  // 📦 CACHE STATIC DATA (IMPORTANT OPTIMIZATION)
  const clients = useMemo(() => safeParse("clients"), []);
  const services = useMemo(() => safeParse("services"), []);
  const barbers = useMemo(() => safeParse("barbers"), []);

  const safeNum = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

  // 📊 DERIVED DATA (MEMOIZED = FASTER UI)
  const stats = useMemo(() => {
    const totalRevenue = bookings.reduce(
      (sum, b) => sum + safeNum(b?.price),
      0
    );

    const totalBookings = bookings.length;

    const serviceCount = {};
    const barberCount = {};

    for (const b of bookings) {
      if (b?.serviceId != null)
        serviceCount[b.serviceId] = (serviceCount[b.serviceId] || 0) + 1;

      if (b?.barberId != null)
        barberCount[b.barberId] = (barberCount[b.barberId] || 0) + 1;
    }

    const topServiceId = Object.entries(serviceCount)
      .sort((a, b) => b[1] - a[1])[0]?.[0];

    const topBarberId = Object.entries(barberCount)
      .sort((a, b) => b[1] - a[1])[0]?.[0];

    const topService = services.find(
      (s) => Number(s?.id) === Number(topServiceId)
    );

    const topBarber = barbers.find(
      (b) => Number(b?.id) === Number(topBarberId)
    );

    const todayStr = new Date().toDateString();

    const todayBookings = bookings.filter(
      (b) =>
        b?.createdAt &&
        new Date(b.createdAt).toDateString() === todayStr
    );

    const todayRevenue = todayBookings.reduce(
      (sum, b) => sum + safeNum(b?.price),
      0
    );

    return {
      totalRevenue,
      totalBookings,
      topService,
      topBarber,
      todayBookings,
      todayRevenue,
    };
  }, [bookings, services, barbers]);

  // 🔗 ENRICH FUNCTION
  const enrich = (list) =>
    list.map((b) => ({
      ...b,
      clientName:
        clients.find((c) => Number(c?.id) === Number(b?.clientId))?.name ||
        "Unknown",
      serviceName:
        services.find((s) => Number(s?.id) === Number(b?.serviceId))?.name ||
        "Unknown",
      barberName:
        barbers.find((br) => Number(br?.id) === Number(b?.barberId))?.name ||
        "Unassigned",
    }));

  const enrichedToday = useMemo(
    () => enrich(stats.todayBookings),
    [stats.todayBookings, clients, services, barbers]
  );

  // ⏱ SAFE TIME PARSER
  const timeToMinutes = (time) => {
    if (typeof time !== "string") return -1;

    const [clock, period] = time.split(" ");
    if (!clock || !period) return -1;

    const [h, m] = clock.split(":").map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return -1;

    let hours = h;
    if (period === "PM" && h !== 12) hours += 12;
    if (period === "AM" && h === 12) hours = 0;

    return hours * 60 + m;
  };

  const nowMinutes = new Date().getHours() * 60 + new Date().getMinutes();

  const nextBooking = useMemo(() => {
    return enrichedToday
      .filter((b) => timeToMinutes(b?.time) >= nowMinutes)
      .sort(
        (a, b) =>
          timeToMinutes(a?.time) - timeToMinutes(b?.time)
      )[0];
  }, [enrichedToday]);

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort(
        (a, b) =>
          new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0)
      )
      .slice(0, 5);
  }, [bookings]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

      {/* STATS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "12px",
        }}
      >
        <StatCard title="Total Revenue" value={`€${stats.totalRevenue}`} />
        <StatCard title="Total Bookings" value={stats.totalBookings} />
        <StatCard title="Top Service" value={stats.topService?.name || "No data"} />
        <StatCard title="Top Barber" value={stats.topBarber?.name || "No data"} />
        <StatCard title="Today's Revenue" value={`€${stats.todayRevenue}`} />
        <StatCard title="Today's Bookings" value={stats.todayBookings.length} />
      </div>

      {/* NEXT */}
      <div
        style={{
          background: "#111113",
          border: "1px solid #27272a",
          borderRadius: "12px",
          padding: "16px",
          color: "white",
        }}
      >
        <h3>Next Appointment</h3>

        {nextBooking ? (
          <>
            <div><strong>{nextBooking.time}</strong></div>
            <div>{nextBooking.clientName}</div>
            <div>{nextBooking.serviceName}</div>
            <div>{nextBooking.barberName}</div>
          </>
        ) : (
          <div style={{ color: "#666" }}>No upcoming bookings</div>
        )}
      </div>

      {/* CHART */}
      <RevenueChart bookings={bookings} />

      {/* RECENT */}
      <div style={{ color: "white" }}>
        <h2>Recent Activity</h2>

        {recentBookings.map((b) => (
          <div
            key={b?.id}
            style={{
              padding: 10,
              border: "1px solid #27272a",
              marginTop: 8,
            }}
          >
            <strong>
              {clients.find((c) => Number(c?.id) === Number(b?.clientId))?.name ||
                "Unknown"}
            </strong>{" "}
            •{" "}
            {services.find((s) => Number(s?.id) === Number(b?.serviceId))?.name ||
              "Service"}
          </div>
        ))}
      </div>
    </div>
  );
}