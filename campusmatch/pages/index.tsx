import { useEffect, useState } from "react";

interface Activity {
  _id: string;
  title: string;
  type: string;
  location?: string;
  startsAt: string;
}

export default function Home() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    fetch("/api/activities")
      .then((r) => r.json())
      .then((d) => setActivities(d.data || []))
      .catch((e) => console.error(e));
  }, []);

  return (
    <main style={{ padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 22, marginBottom: 12 }}>
        CampusMatch — Upcoming Activities
      </h1>

      {activities.length === 0 ? (
        <p>No upcoming activities yet — create one with a POST request.</p>
      ) : (
        activities.map((a) => (
          <div
            key={a._id}
            style={{
              border: "1px solid #ddd",
              padding: 12,
              marginBottom: 10,
            }}
          >
            <strong>{a.title}</strong>
            <div>
              {a.type} — {a.location || "Campus"}
            </div>
            <div>{new Date(a.startsAt).toLocaleString()}</div>
          </div>
        ))
      )}
    </main>
  );
}