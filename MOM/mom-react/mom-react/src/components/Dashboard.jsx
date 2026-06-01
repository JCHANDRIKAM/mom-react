import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const [meetings, setMeetings] = useState([]);

  const email = localStorage.getItem("user_id");

  useEffect(() => {
    if (!email) {
      navigate("/");
      return;
    }

    fetch(`http://localhost:5000/history/${email}`)
      .then(res => res.json())
      .then(data => {
        setMeetings(data);
      })
      .catch(err => console.error(err));

  }, [email, navigate]);

  const totalMeetings = meetings.length;
  const totalActionItems = meetings.reduce(
  (sum, m) => sum + (m.action_items ? m.action_items.length : 0),
  0
);

const totalDecisions = meetings.reduce(
  (sum, m) => sum + (m.insights?.total_decisions || 0),
  0
);

const totalDeadlines = meetings.reduce(
  (sum, m) => sum + (m.insights?.total_deadlines || 0),
  0
);
const riskValue = (risk) => {
  if (risk === "High") return 3;
  if (risk === "Medium") return 2;
  return 1;
};
const riskColor = (risk) => {
  if (risk === "High") return "#ef4444";   // red
  if (risk === "Medium") return "#f59e0b"; // orange
  return "#10b981";                        // green
};
  const combinedChartData = meetings.slice(0,7).map((m)=>({
  name: m.title || "Meeting",
  tasks: m.action_items ? m.action_items.length : 0,
  risk: riskValue(m.insights?.risk_level),
  riskLevel: m.insights?.risk_level || "Low"
}));
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {

    const meeting = combinedChartData.find(m => m.name === label);

    return (
      <div style={{
        background: "white",
        padding: "10px",
        borderRadius: "6px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <p style={{fontWeight:"bold"}}>{label}</p>

        <p style={{color:"#6366f1"}}>
          Action Items : {meeting.tasks}
        </p>

        <p style={{color:riskColor(meeting.riskLevel)}}>
          Risk Level : {meeting.riskLevel}
        </p>
      </div>
    );
  }

  return null;
};

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <h2>MOM.ai Dashboard</h2>

        <div>
          <button
            className="btn-upload"
            onClick={() => navigate("/upload")}
          >
            Upload Meeting
          </button>

          <button
            className="btn-logout"
            onClick={() => {
              localStorage.removeItem("user_id");
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-container">

        <div className="stats-grid">

  <div className="stat-card">
    <h3>Total Meetings</h3>
    <p>{totalMeetings}</p>
  </div>

    <div className="stat-card">
        <h3>Action Items</h3>
        <p>{totalActionItems}</p>
      </div>

      <div className="stat-card">
        <h3>Decisions</h3>
        <p>{totalDecisions}</p>
      </div>

      <div className="stat-card">
        <h3>Deadlines</h3>
        <p>{totalDeadlines}</p>
      </div>

    </div>
        <div className="recent-meetings">

          <h3>Recent Meetings (Click to view details)</h3>

          {meetings.length === 0 ? (
            <p>No meetings yet</p>
          ) : (
            meetings.slice(0,5).map((m)=>(
            <div key={m.id} className="meeting-card">

  <h4>{m.title}</h4>
  <p>{m.summary?.slice(0,100)}...</p>

  <div style={{marginTop:"10px"}}>

    <button
      onClick={()=>navigate("/meeting",{state:m})}
      style={{marginRight:"10px"}}
    >
      View Details
    </button>

    <button
      onClick={async ()=>{

        const res = await fetch("http://localhost:5000/download/pdf",{
          method:"POST",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({
            title:m.title,
            summary:m.summary,
            action_items:m.action_items,
            insights:m.insights,
            deadline:m.deadline
          })
        })

        const blob = await res.blob()
        const url = window.URL.createObjectURL(blob)

        const a = document.createElement("a")
        a.href = url
        a.download = "meeting_report.pdf"
        a.click()

      }}
    >
      Download Report
    </button>

  </div>

</div>
            ))
          )}

        </div>

        <div className="chart-container">

          <h3>Action Items per Meeting</h3>

        <ResponsiveContainer width="100%" height={350}>
        <BarChart data={combinedChartData}>
        <XAxis dataKey="name"/>
        <YAxis/>
        <Tooltip content={<CustomTooltip />} />

        <Bar
        dataKey="tasks"
        fill="#6366f1"
        radius={[6,6,0,0]}
        name="Action Items"/>
              <Bar
        dataKey="risk"
        radius={[6,6,0,0]}
        name="Risk Level"
        >
        {combinedChartData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={riskColor(entry.riskLevel)} />
        ))}
        </Bar>

  </BarChart>
</ResponsiveContainer>

        </div>
        <div style={{marginTop:"10px"}}>
        <span style={{color:"#6366f1"}}>■ Action Items</span>
        <span style={{marginLeft:"20px",color:"#ef4444"}}>■ Risk Level</span>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;