export interface User {
  id: string;
  username: string;
  fullName: string;
  role: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  dueDate: string;
  projectId: string;
}

export interface Document {
  id: string;
  name: string;
  url: string;
  projectId: string;
}
