export interface CourseDto {
  id?: number;
  title: string;
  description?: string;
  price?: number;
  status: 'draft' | 'published' | 'archived';
  category_id: number;
}

const API_BASE = typeof process !== 'undefined' && (process.env.API_BASE_URL) ? process.env.API_BASE_URL : 'http://localhost:8000';

async function request(path: string, opts: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...opts
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return res.json();
}

export function createCourse(payload: CourseDto) {
  return request(`/api/courses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }) as Promise<CourseDto>;
}

export function updateCourse(id: number, payload: Partial<CourseDto>) {
  return request(`/api/courses/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }) as Promise<CourseDto>;
}

export function getCourse(id: number) {
  return request(`/api/courses/${id}`) as Promise<CourseDto>;
}
