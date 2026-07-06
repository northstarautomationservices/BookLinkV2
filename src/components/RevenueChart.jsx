import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function RevenueChart({ bookings }) {
  const last7Days = {};


  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toDateString();
    last7Days[key] = 0;
  }

  bookings.forEach((b) => {
    const day = new Date(b.createdAt).toDateString();
    if (last7Days[day] !== undefined) {
      last7Days[day] += Number(b.price || 0);
    }
  });

  const data = Object.keys(last7Days).map((day) => ({
    day: new Date(day).toLocaleDateString("en-GB", { weekday: "short" }),
    revenue: last7Days[day],
  }));

  return (
    <div style={{ width: "100%", height: 300, marginTop: 20 }}>
      <ResponsiveContainer>
      <LineChart data={data}>
  <defs>
    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
    </linearGradient>
  </defs>

  <XAxis dataKey="day" axisLine={false} tickLine={false} />
  <YAxis axisLine={false} tickLine={false} />

  <Tooltip
    contentStyle={{
      backgroundColor: "#111113",
      border: "1px solid #27272a",
      borderRadius: "10px",
      color: "white"
    }}
    labelStyle={{ color: "#a1a1aa" }}
  />

  <Line
    type="monotone"
    dataKey="revenue"
    stroke="#6366f1"
    strokeWidth={3}
    dot={{ r: 4 }}
    activeDot={{ r: 6 }}
  />
</LineChart>
      </ResponsiveContainer>
    </div>
  );
}