import { request } from "./api";

export function getProjects() {
  return request("/projects");
}

export async function getProjectById(id) {

  const data = await request(`/projects/${id}`);

  return Array.isArray(data)
    ? data[0] ?? null
    : data;
}

export function createProject(project) {

  return request("/projects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(project)
  });
}

export function updateProject(id, project) {

  return request(`/projects/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(project)
  });
}

export function deleteProject(id) {

  return request(`/projects/${id}`, {
    method: "DELETE"
  });
}