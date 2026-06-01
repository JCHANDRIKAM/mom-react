import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./MeetingDetails.css";

const MeetingDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const meeting = location.state;

  if (!meeting) {
    return <p>No meeting data found</p>;
  }

  return (
    <div className="meeting-details-page">

      <nav className="details-navbar">
        <h2>MOM.ai Meeting Details</h2>

        <button
          className="btn-back"
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>
      </nav>

      <div className="details-container">

        <h2>{meeting.title}</h2>

        <div className="details-section">
          <h3>Summary</h3>
          <p>{meeting.summary}</p>
        </div>

        <div className="details-section">
          <h3>Action Items</h3>
          {meeting.action_items?.length > 0 ? (
        <ul>
            {meeting.action_items.map((item,i)=>(
            <li key={i}>{item.task || item}</li>
            ))}
        </ul>
        ) : (
        <p>No action items detected</p>
        )}
        </div>

        <div className="details-section">
          <h3>Insights</h3>
          <ul>
            <li>Total Decisions: {meeting.insights?.total_decisions}</li>
            <li>Total Action Items: {meeting.insights?.total_action_items}</li>
            <li>Risk Level: {meeting.insights?.risk_level}</li>
          </ul>
        </div>

        <div className="details-section">
          <h3>Deadline</h3>
          <p>{meeting.deadline || "No deadline detected"}</p>
        </div>

      </div>

    </div>
  );
};

export default MeetingDetails;