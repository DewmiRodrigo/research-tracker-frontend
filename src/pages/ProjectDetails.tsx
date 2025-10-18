import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
  startDate: string;
  endDate: string;
  supervisor: string;
}

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/v1/projects/${id}`)
      .then((res) => setProject(res.data))
      .catch((err) => console.error("Error fetching project:", err));
  }, [id]);

  if (!project) return <p>Loading project details...</p>;

  return (
    <div className="page-container">
      <h1>📘 Project Details</h1>
      <div className="card">
        <h2>{project.title}</h2>
        <p><strong>Description:</strong> {project.description}</p>
        <p><strong>Status:</strong> {project.status}</p>
        <p><strong>Start Date:</strong> {new Date(project.startDate).toLocaleDateString()}</p>
        <p><strong>End Date:</strong> {new Date(project.endDate).toLocaleDateString()}</p>
        <p><strong>Supervisor:</strong> {project.supervisor}</p>
      </div>
    </div>
  );
};

export default ProjectDetails;
