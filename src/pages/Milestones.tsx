import React, { useEffect, useState } from "react";
import axios from "axios";

interface Milestone {
  id: string;
  name: string;
  description: string;
  dueDate: string;
  status: string;
  projectId: string;
}

const Milestones: React.FC = () => {
  const [milestones, setMilestones] = useState<Milestone[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/v1/milestones")
      .then((res) => setMilestones(res.data))
      .catch((err) => console.error("Error fetching milestones:", err));
  }, []);

  return (
    <div className="page-container">
      <h1>🏁 Project Milestones</h1>
      {milestones.length === 0 ? (
        <p>No milestones found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Project ID</th>
            </tr>
          </thead>
          <tbody>
            {milestones.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.name}</td>
                <td>{m.description}</td>
                <td>{new Date(m.dueDate).toLocaleDateString()}</td>
                <td>{m.status}</td>
                <td>{m.projectId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Milestones;
