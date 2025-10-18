import { useEffect, useState } from "react";
import API from "../api";
import { Project } from "../types";
import { Link } from "react-router-dom";

const ProjectList = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  const fetchProjects = async () => {
    const res = await API.get("/v1/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div>
      <h2>Projects</h2>
      <Link to="/add">Add Project</Link>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            <Link to={`/projects/${p.id}`}>{p.title}</Link> - {p.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectList;
