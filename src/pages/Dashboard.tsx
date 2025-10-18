import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);

  const loadProjects = async () => {
    const res = await api.get("/v1/projects");
    setProjects(res.data);
  };

  const deleteProject = async (id: string) => {
    await api.delete(`/v1/projects/${id}`);
    loadProjects();
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <div>
      <h2>Projects Dashboard</h2>
      {projects.map((p) => (
        <div key={p.id} className="card">
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p>Status: {p.status}</p>
          {user?.role === "ADMIN" && <button onClick={() => deleteProject(p.id)}>Delete</button>}
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
