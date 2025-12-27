export interface User {
  id: number;
  email: string;
  username: string;
  created_at: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  has_physical: boolean;
  has_digital: boolean;
  current_page: number;
  total_pages: number;
  notes: string | null;
  cover_url: string | null;
  status: 'unread' | 'reading' | 'completed';
  owner_id: number;
  created_at: string;
  updated_at: string;
}

export interface BookCreate {
  title: string;
  author: string;
  has_physical?: boolean;
  has_digital?: boolean;
  current_page?: number;
  total_pages?: number;
  notes?: string;
  cover_url?: string;
  status?: 'unread' | 'reading' | 'completed';
}

export interface Stats {
  total: number;
  reading: number;
  completed: number;
  unread: number;
  physical: number;
  digital: number;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}
