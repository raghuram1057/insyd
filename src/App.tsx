import React, { useState, useEffect } from 'react';
import { api } from './api';
import { User } from './types';
import NotificationList from './components/NotificationList';
import CreateNotification from './components/CreateNotification';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userData = await api.getUsers();
        setUsers(userData);
        if (userData.length > 0) {
          setSelectedUserId(userData[0].id);
        }
      } catch (err) {
        console.error('Failed to fetch users:', err);
      }
    };

    fetchUsers();
  }, []);

  const handleNotificationCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Insyd Notification System POC
          </h1>
          <p className="text-gray-600">
            A proof of concept notification system for the Architecture Industry social platform
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select User to View Notifications
          </label>
          <select
            value={selectedUserId || ''}
            onChange={(e) => setSelectedUserId(parseInt(e.target.value))}
            className="border border-gray-300 rounded-md px-3 py-2"
          >
            {users.map(user => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
        </div>

        <CreateNotification 
          users={users} 
          onNotificationCreated={handleNotificationCreated} 
        />

        {selectedUserId && (
          <NotificationList 
            key={`${selectedUserId}-${refreshTrigger}`}
            userId={selectedUserId} 
          />
        )}
      </div>
    </div>
  );
}

export default App;