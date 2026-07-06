import { useEffect, useState, useMemo } from "react";

const times = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

const safeParse = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch {
    return [];
  }
};

export default function Bookings() {
  const [bookings, setBookings] = useState(() => safeParse("bookings"));
  const [clients] = useState(() => safeParse("clients"));
  const [services] = useState(() => safeParse("services"));
  const [barbers] = useState(() => safeParse("barbers"));

  const [selectedClient, setSelectedClient] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedBarber, setSelectedBarber] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterBarber, setFilterBarber] = useState("");

  const [slotWarning, setSlotWarning] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("bookings", JSON.stringify(bookings));
      window.dispatchEvent(new Event("bookingsUpdated"));
    } catch {
      console.warn("Couldn't save bookings");
    }
  }, [bookings]);

  // 🔥 LIVE SLOT CONFLICT CHECK
  useEffect(() => {
    if (!selectedBarber || !selectedTime) {
      setSlotWarning("");
      return;
    }

    const conflict = bookings.some(
      (b) =>
        b?.id !== editingId &&
        b?.time === selectedTime &&
        Number(b?.barberId) === Number(selectedBarber)
    );

    setSlotWarning(
      conflict ? "⚠️ Barber already booked at this time" : ""
    );
  }, [selectedBarber, selectedTime, bookings, editingId]);

  const getClient = (id) =>
    clients.find((c) => Number(c?.id) === Number(id));

  const getService = (id) =>
    services.find((s) => Number(s?.id) === Number(id));

  const getBarber = (id) =>
    barbers.find((b) => Number(b?.id) === Number(id));

  const resetForm = () => {
    setSelectedClient("");
    setSelectedService("");
    setSelectedBarber("");
    setSelectedTime("");
    setEditingId(null);
  };

  const addBooking = () => {
    if (
      !selectedClient ||
      !selectedService ||
      !selectedBarber ||
      !selectedTime
    )
      return;

    // BLOCK IF CONFLICT
    const conflict = bookings.some(
      (b) =>
        b?.id !== editingId &&
        b?.time === selectedTime &&
        Number(b?.barberId) === Number(selectedBarber)
    );

    if (conflict) return;

    const service = services.find(
      (s) => Number(s?.id) === Number(selectedService)
    );

    if (editingId) {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === editingId
            ? {
                ...b,
                clientId: Number(selectedClient),
                serviceId: Number(selectedService),
                barberId: Number(selectedBarber),
                time: selectedTime,
                price: service?.price || 0,
                duration: service?.duration || 0,
              }
            : b
        )
      );

      resetForm();
      return;
    }

    const newBooking = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      clientId: Number(selectedClient),
      serviceId: Number(selectedService),
      barberId: Number(selectedBarber),
      time: selectedTime,
      price: service?.price || 0,
      duration: service?.duration || 0,
    };

    setBookings((prev) => [...prev, newBooking]);
    resetForm();
  };

  const editBooking = (booking) => {
    setEditingId(booking.id);
    setSelectedClient(String(booking.clientId));
    setSelectedService(String(booking.serviceId));
    setSelectedBarber(String(booking.barberId));
    setSelectedTime(booking.time);
  };

  const deleteBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b?.id !== id));
    if (editingId === id) resetForm();
  };

  const filteredBookings = useMemo(() => {
    return (bookings || []).filter((booking) => {
      const clientName =
        getClient(booking?.clientId)?.name?.toLowerCase() || "";
      const serviceName =
        getService(booking?.serviceId)?.name?.toLowerCase() || "";
      const barberName =
        getBarber(booking?.barberId)?.name?.toLowerCase() || "";
      const time = booking?.time?.toLowerCase() || "";

      const term = search.toLowerCase();

      const matchesSearch =
        clientName.includes(term) ||
        serviceName.includes(term) ||
        barberName.includes(term) ||
        time.includes(term);

      const matchesBarber =
        !filterBarber ||
        Number(booking?.barberId) === Number(filterBarber);

      return matchesSearch && matchesBarber;
    });
  }, [bookings, search, filterBarber]);

  const getBookingAtTime = (time) =>
    filteredBookings.find((b) => b?.time === time);

  const isBlocked = !!slotWarning;

  return (
    <div style={{ color: "white", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "600" }}>Bookings</h1>

      {/* SEARCH */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={inputStyle}
        />

        <select
          value={filterBarber}
          onChange={(e) => setFilterBarber(e.target.value)}
          style={inputStyle}
        >
          <option value="">All Barbers</option>
          {barbers.map((b) => (
            <option key={b?.id} value={b?.id}>
              {b?.name}
            </option>
          ))}
        </select>
      </div>

      {/* FORM */}
      <div style={{ display: "grid", gap: "10px", maxWidth: "420px" }}>
        <select
          value={selectedClient}
          onChange={(e) => setSelectedClient(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Client</option>
          {clients.map((c) => (
            <option key={c?.id} value={c?.id}>
              {c?.name}
            </option>
          ))}
        </select>

        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Service</option>
          {services.map((s) => (
            <option key={s?.id} value={s?.id}>
              {s?.name}
            </option>
          ))}
        </select>

        <select
          value={selectedBarber}
          onChange={(e) => setSelectedBarber(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Barber</option>
          {barbers.map((b) => (
            <option key={b?.id} value={b?.id}>
              {b?.name}
            </option>
          ))}
        </select>

        <select
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Time</option>
          {times.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        {/* WARNING */}
        {slotWarning && (
          <div style={{ color: "#ef4444", fontSize: "13px" }}>
            {slotWarning}
          </div>
        )}

        <button
          onClick={addBooking}
          disabled={isBlocked}
          style={{
            ...buttonStyle,
            opacity: isBlocked ? 0.5 : 1,
            cursor: isBlocked ? "not-allowed" : "pointer",
          }}
        >
          {editingId ? "Save Changes" : "Add Booking"}
        </button>

        {editingId && (
          <button onClick={resetForm} style={cancelStyle}>
            Cancel Edit
          </button>
        )}
      </div>

      {/* CALENDAR */}
      <div style={{ display: "grid", gap: "10px", marginTop: "20px" }}>
        {times.map((time) => {
          const booking = getBookingAtTime(time);

          return (
            <div key={time} style={slotStyle}>
              <div style={{ width: "100px", color: "#a1a1aa" }}>
                {time}
              </div>

              <div style={{ flex: 1 }}>
                {booking ? (
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <strong>{getClient(booking?.clientId)?.name}</strong> —{" "}
                      {getService(booking?.serviceId)?.name}
                    </div>

                    <div style={{ display: "flex", gap: "6px" }}>
                      <button onClick={() => editBooking(booking)} style={smallBtn}>
                        Edit
                      </button>
                      <button onClick={() => deleteBooking(booking.id)} style={deleteStyle}>
                        Delete
                      </button>
                    </div>
                  </div>
                ) : (
                  <span style={{ color: "#555" }}>Free slot</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}const inputStyle = {
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #2a2a2a",
  background: "#0f0f10",
  color: "white",
};

const buttonStyle = {
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(135deg,#3b82f6,#6366f1)",
  color: "white",
  cursor: "pointer",
};

const cancelStyle = {
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #333",
  background: "#1f1f22",
  color: "white",
};

const slotStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "14px",
  borderRadius: "12px",
  background: "#111113",
  border: "1px solid #27272a",
};

const deleteStyle = {
  background: "#1f1f22",
  border: "1px solid #2a2a2a",
  color: "#ef4444",
  padding: "6px 10px",
  borderRadius: "8px",
  cursor: "pointer",
};

const smallBtn = {
  background: "#1f1f22",
  border: "1px solid #2a2a2a",
  color: "white",
  padding: "6px 10px",
  borderRadius: "8px",
  cursor: "pointer",
};