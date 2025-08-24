export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface Notification {
  id: number;
  user_id: number;
  type: 'follow' | 'like' | 'comment' | 'job';
  title: string;
  message: string;
  from_user_id?: number;
  from_user_name?: string;
  is_read: boolean;
  created_at: string;
}