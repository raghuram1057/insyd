import { User, Notification } from './types';

const API_BASE_URL = 'https://insydbackend-1-k9a5.onrender.com/api';

export const api = {
  // Users
  getUsers: async (): Promise<User[]> => {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  },

  // Notifications
  getNotifications: async (userId: number, limit = 50, offset = 0): Promise<Notification[]> => {
    const response = await fetch(`${API_BASE_URL}/notifications/${userId}?limit=${limit}&offset=${offset}`);
    if (!response.ok) throw new Error('Failed to fetch notifications');
    return response.json();
  },

  getUnreadCount: async (userId: number): Promise<{ unreadCount: number }> => {
    const response = await fetch(`${API_BASE_URL}/notifications/${userId}/unread-count`);
    if (!response.ok) throw new Error('Failed to fetch unread count');
    return response.json();
  },

  markAsRead: async (notificationId: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/notifications/${notificationId}/read`, {
      method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to mark notification as read');
  },

  markAllAsRead: async (userId: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/notifications/user/${userId}/read-all`, {
      method: 'PUT',
    });
    if (!response.ok) throw new Error('Failed to mark all notifications as read');
  },

  createNotification: async (notification: {
    user_id: number;
    type: string;
    title: string;
    message: string;
    from_user_id?: number;
  }): Promise<{ id: number; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(notification),
    });
    if (!response.ok) throw new Error('Failed to create notification');
    return response.json();
  },
};