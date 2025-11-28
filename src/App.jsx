import React from "react";
import './App.css';

function App() {
  // Calendar events (one-time)
  const calendarEvents = [
    { id: 1, title: "Project Review", date: "2025-12-01", start: "10:00", end: "11:00", type: "CAL" },
    { id: 2, title: "Doctor Appointment", date: "2025-12-03", start: "11:30", end: "12:15", type: "CAL" },
    { id: 3, title: "Tournament", date: "2025-12-05", start: "16:30", end: "18:00", type: "CAL" },
  ];

  // Weekly timetable slots (weekday: Sun=0, Mon=1, ... Sat=6)
  const timetableSlots = [
    { id: 1, title: "Maths", weekday: 1, start: "09:00", end: "10:30", type: "TT" },   // Mon
    { id: 2, title: "Physics", weekday: 3, start: "11:00", end: "12:00", type: "TT" }, // Wed
    { id: 3, title: "Sports", weekday: 5, start: "16:00", end: "17:30", type: "TT" },  // Fri
  ];

  // Expand timetable into dated events within range
  const expandTimetable = (timetable, startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const events = [];
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const weekday = d.getDay();
      timetable.forEach((slot) => {
        if (slot.weekday === weekday) {
          const dateStr = d.toISOString().split("T")[0];
          events.push({ ...slot, date: dateStr, key: `${slot.id}-${dateStr}-${slot.start}` });
        }
      });
    }
    return events;
  };

  // Merge and sort
  const mergeEvents = (calendar, timetable, startDate, endDate) => {
    const expanded = expandTimetable(timetable, startDate, endDate);
    const all = [...calendar, ...expanded];
    return all.sort((a, b) => new Date(`${a.date} ${a.start}`) - new Date(`${b.date} ${b.start}`));
  };

  const mergedEvents = mergeEvents(calendarEvents, timetableSlots, "2025-12-01", "2025-12-07");

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <span className="icon" role="img" aria-label="calendar">📅</span>
          <h1>Calendar + Timetable Merge</h1>
        </header>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Start</th>
                <th>End</th>
                <th>Title</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {mergedEvents.map((e) => (
                <tr key={e.key || `${e.date}-${e.start}-${e.title}`}>
                  <td>{e.date}</td>
                  <td>{e.start}</td>
                  <td>{e.end}</td>
                  <td className="title-cell">{e.title}</td>
                  <td>
                    <span className={e.type === "CAL" ? "badge cal" : "badge tt"}>
                      {e.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="footer">
          <span>Total items: {mergedEvents.length}</span>
          <span className="dot">•</span>
          <span>Week: 1–7 Dec 2025</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
