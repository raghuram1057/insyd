import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { api } from '../api';
import { User } from '../types';

interface CreateNotificationProps {
  users: User[];
  onNotificationCreated: () => void;
}

const CreateNotification: React.FC<CreateNotificationProps> = ({ users, onNotificationCreated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    user_id: '',
    type: 'follow',
    title: '',
    message: '',
    from_user_id: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createNotification({
        user_id: parseInt(formData.user_id),
        type: formData.type,
        title: formData.title,
        message: formData.message,
        from_user_id: formData.from_user_id ? parseInt(formData.from_user_id) : undefined
      });
      setFormData({
        user_id: '',
        type: 'follow',
        title: '',
        message: '',
        from_user_id: ''
      });
      setIsOpen(false);
      onNotificationCreated();
    } catch (err) {
      console.error('Failed to create notification:', err);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="mb-4 flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        <Plus size={20} />
        <span>Create Test Notification</span>
      </button>
    );
  }

  return (
    <div className="mb-4 bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Create Test Notification</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Recipient
          </label>
          <select
            value={formData.user_id}
            onChange={(e) => setFormData(prev => ({ ...prev, user_id: e.target.value }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            required
          >
            <option value="">Select user</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Type
          </label>
          <select
            value={formData.type}
            onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="follow">Follow</option>
            <option value="like">Like</option>
            <option value="comment">Comment</option>
            <option value="job">Job</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
            rows={3}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            From User (optional)
          </label>
          <select
            value={formData.from_user_id}
            onChange={(e) => setFormData(prev => ({ ...prev, from_user_id: e.target.value }))}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select user</option>
            {users.map(user => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </div>

        <div className="flex space-x-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Create
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNotification;