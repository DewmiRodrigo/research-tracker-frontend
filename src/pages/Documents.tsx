import React, { useEffect, useState } from "react";
import axios from "axios";

interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  projectId: string;
}

const Documents: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/v1/documents")
      .then((res) => setDocuments(res.data))
      .catch((err) => console.error("Error fetching documents:", err));
  }, []);

  return (
    <div className="page-container">
      <h1>📄 Documents</h1>
      {documents.length === 0 ? (
        <p>No documents found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Document Name</th>
              <th>Type</th>
              <th>Uploaded On</th>
              <th>Project ID</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.id}</td>
                <td>{doc.name}</td>
                <td>{doc.type}</td>
                <td>{new Date(doc.uploadDate).toLocaleDateString()}</td>
                <td>{doc.projectId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Documents;
