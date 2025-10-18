// Updated: 17/10/2025 - Calendar + Digital Clock
import React, { useEffect, useState } from "react";
import "./Time.css";

const Time = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timeID = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(timeID);
  }, []);

  // Generate calendar days for the current month
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysArray = [];
  for (let i = 0; i < firstDay; i++) {
    daysArray.push(""); // empty cells before first day
  }
  for (let d = 1; d <= daysInMonth; d++) {
    daysArray.push(d);
  }

  return (
    <div className="calendar-time-bg">
      <h2 className="time-title">📅 Calendar & Digital Clock</h2>

      <div className="clock-section">
        <h3 className="time-text">{date.toLocaleTimeString()}</h3>
        <p className="date-text">
          {date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div className="calendar">
        <div className="calendar-header">
          {date.toLocaleString("default", { month: "long" })} {year}
        </div>

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="calendar-grid">
              {day}
            </div>
          ))}

          {daysArray.map((day, index) => (
            <div
              key={index}
              className={`day-cell ${
                day === date.getDate() ? "today" : ""
              } ${day === "" ? "empty" : ""}`}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Time;
