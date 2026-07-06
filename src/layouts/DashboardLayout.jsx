import { Link, useLocation } from "react-router-dom";

export default function DashboardLayout({ children }) {
  const location = useLocation();

  const linkStyle = (path) => ({
    display: "block",
    padding: "10px 12px",
    borderRadius: "8px",
    marginBottom: "6px",
    textDecoration: "none",
    color: location.pathname === path ? "white" : "#a1a1aa",
    background: location.pathname === path ? "#27272a" : "transparent"
  });

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      width: "100%",
      background: "#09090b",
      color: "white"
    }}>
      
      {/* Sidebar */}
      <aside style={{
  width: "260px",
  flex: "0 0 260px",
  background: "#09090b",
  padding: "16px"
}}>
        <h2 style={{ marginBottom: "20px" }}>Barber SaaS</h2>

        <Link to="/" style={linkStyle("/")}>
          Dashboard
        </Link>

        <Link to="/bookings" style={linkStyle("/bookings")}>
          Bookings
        </Link>

        <Link to="/clients" style={linkStyle("/clients")}>
          Clients
        </Link>
        <Link to="/services" style={linkStyle("/services")}>
  Services
</Link>
<Link to="/barbers" style={linkStyle("/barbers")}>
  Barbers
</Link>
      </aside>
      {/* Main */}
      <main style={{
  flex: 1,
  minWidth: 0,
  background: "#09090b",
  padding: "24px",
  display: "block"
}}>
  {children}
</main>

    </div>
  );
}
