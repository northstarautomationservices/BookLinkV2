import DashboardStats from "../components/DashboardStats";

export default function Dashboard() {
  return (
    <div style={{ color: "white" }}>
      <h1 style={{ marginBottom: "30px" }}>
        Welcome back 👋
      </h1>

      <DashboardStats />
    </div>
  );
}