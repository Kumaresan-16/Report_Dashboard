import { useEffect, useMemo, useState } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line,
  ResponsiveContainer, Legend
} from "recharts";

function ReportDashboard() {
  const [data, setData] = useState([]);
  const [selectedUser, setSelectedUser] = useState("all");
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/logs")
      .then(res => res.json())
      .then(setData)
      .catch(() => console.log("Error loading data"));
  }, []);

  // 🔍 FILTERED DATA (overall / per user)
  const filtered = useMemo(() => {
    return selectedUser === "all"
      ? data
      : data.filter(d => d.user === selectedUser);
  }, [data, selectedUser]);

  // 🔢 KPIs
  const total = filtered.length;
  const success = filtered.filter(d => d.status === "Success").length;
  const fail = filtered.filter(d => d.status === "Fail").length;
  const successRate = total ? ((success / total) * 100).toFixed(1) : 0;

  // 🔁 Repeat (same opp + call)
  const uniq = new Set(filtered.map(d => d.opportunity_name + "_" + d.llm_call));
  const repeat = total - uniq.size;
  const repeatRate = total ? ((repeat / total) * 100).toFixed(1) : 0;

  const activeUsers = new Set(filtered.map(d => d.user)).size;

  // 📊 CHART DATA
  const modelData = toCountArray(filtered, "model");
  const featureData = toCountArray(filtered, "llm_call");
  const userData = toCountArray(filtered, "user");

  const statusData = [
    { name: "Success", value: success },
    { name: "Fail", value: fail }
  ];

  // ⏱️ TIME (group by hour)
  const timeData = useMemo(() => {
    const map = {};
    filtered.forEach(d => {
      const hour = d.created_at?.slice(11, 13) || "00";
      map[hour] = (map[hour] || 0) + 1;
    });
    return Object.entries(map).map(([hour, value]) => ({ hour, value }));
  }, [filtered]);

  // 🧠 REPORT GENERATION
  const generateReport = () => {
    if (!filtered.length) return;

    const topUser = getTop(filtered, "user");
    const topCall = getTop(filtered, "llm_call");
    const topModel = getTop(filtered, "model");

    setReport({
      topUser,
      topCall,
      topModel,
      summary: `${topUser} uses LLM most. "${topCall}" is dominant feature. ${topModel} is preferred model.`
    });
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>

      {/* HEADER */}
      <div style={header}>
        <h1>📊 Report Dashboard</h1>

        <div>
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
            style={dropdown}
          >
            <option value="all">All Users</option>
            {[...new Set(data.map(d => d.user))].map(u => (
              <option key={u}>{u}</option>
            ))}
          </select>

          <button onClick={generateReport} style={btn}>
            ➕ Generate Report
          </button>
        </div>
      </div>

      {/* KPI */}
      <div style={grid}>
        <Card title="Total Calls" value={total} />
        <Card title="Success Rate" value={`${successRate}%`} />
        <Card title="Errors" value={fail} />
        <Card title="Repeat %" value={`${repeatRate}%`} />
        <Card title="Active Users" value={activeUsers} />
      </div>

      {/* REPORT */}
      {report && (
        <div style={reportBox}>
          <h3>📑 Insight</h3>
          <p><b>Top User:</b> {report.topUser}</p>
          <p><b>Top Feature:</b> {report.topCall}</p>
          <p><b>Top Model:</b> {report.topModel}</p>
          <p>💡 {report.summary}</p>
        </div>
      )}

      {/* CHARTS */}
      <div style={chartGrid}>

        <ChartCard title="Model Usage">
          <PieChart width={300} height={250}>
            <Pie data={modelData} dataKey="value">
              {modelData.map((_, i) => <Cell key={i} />)}
            </Pie>
            <Tooltip /><Legend />
          </PieChart>
        </ChartCard>

        <ChartCard title="Feature Usage">
          <BarChart width={300} height={250} data={featureData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" /><YAxis />
            <Tooltip /><Bar dataKey="value" />
          </BarChart>
        </ChartCard>

        <ChartCard title="User Activity">
          <BarChart width={300} height={250} data={userData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" /><YAxis />
            <Tooltip /><Bar dataKey="value" />
          </BarChart>
        </ChartCard>

        <ChartCard title="Success vs Fail">
          <PieChart width={300} height={250}>
            <Pie data={statusData} dataKey="value">
              {statusData.map((_, i) => <Cell key={i} />)}
            </Pie>
            <Tooltip /><Legend />
          </PieChart>
        </ChartCard>

        <ChartCard title="Usage Over Time">
          <LineChart width={350} height={250} data={timeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" />
          </LineChart>
        </ChartCard>

      </div>

      {/* TABLE */}
      <div style={{ marginTop: 30 }}>
        <h2>LLM Logs</h2>

        <table style={table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Call</th>
              <th>Status</th>
              <th>User</th>
              <th>Model</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((d, i) => (
              <tr key={i}>
                <td>{d.opportunity_id}</td>
                <td>{d.opportunity_name}</td>
                <td>{d.llm_call}</td>

                <td>
                  <span style={status(d.status)}>
                    {d.status}
                  </span>
                </td>

                <td>{d.user}</td>

                <td>
                  <span style={model(d.model)}>
                    {d.model}
                  </span>
                </td>

                <td>{d.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

// 🔧 HELPERS
const toCountArray = (arr, key) =>
  Object.entries(arr.reduce((a, d) => {
    a[d[key]] = (a[d[key]] || 0) + 1;
    return a;
  }, {})).map(([name, value]) => ({ name, value }));

const getTop = (arr, key) => {
  const count = {};
  arr.forEach(d => count[d[key]] = (count[d[key]] || 0) + 1);
  return Object.keys(count).reduce((a, b) => count[a] > count[b] ? a : b);
};

// 🎨 UI
const header = { display: "flex", justifyContent: "space-between" };
const grid = { display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 15 };
const chartGrid = { display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20, marginTop: 30 };

const btn = { marginLeft: 10, padding: 10, background: "green", color: "white", border: "none", borderRadius: 8 };
const dropdown = { padding: 10 };

const table = { width: "100%", marginTop: 20, background: "#fff" };

const status = s => ({
  padding: "5px 10px",
  borderRadius: 10,
  background: s === "Success" ? "#d4edda" : "#f8d7da"
});

const model = m => ({
  padding: "5px 10px",
  borderRadius: 10,
  background: m === "gemini" ? "#e3f2fd" : "#f3e5f5"
});

const reportBox = { marginTop: 20, padding: 15, background: "#fff" };

function Card({ title, value }) {
  return (
    <div style={{ padding: 15, background: "#fff", borderRadius: 10 }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div style={{ background: "#fff", padding: 15, borderRadius: 10 }}>
      <h4>{title}</h4>
      <ResponsiveContainer width="100%" height={250}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}

export default ReportDashboard;