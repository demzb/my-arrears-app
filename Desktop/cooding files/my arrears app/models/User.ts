export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'clerk';
  created_at: string;
  updated_at: string;
}