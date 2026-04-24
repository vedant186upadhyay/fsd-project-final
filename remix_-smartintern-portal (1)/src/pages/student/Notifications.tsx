import React from 'react';
import { useStore } from '../../store';
import { Bell, Check } from 'lucide-react';
import { cn } from '../../utils';

export function StudentNotifications() {
  const { notifications, studentProfile, markNotificationRead } = useStore();

  const myNotifications = notifications
    .filter(n => n.studentId === studentProfile?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Notifications</h1>
        <p className="text-gray-600">Stay updated on your application status and matches.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {myNotifications.length > 0 ? (
          <ul className="divide-y divide-gray-100">
            {myNotifications.map(notif => (
              <li 
                key={notif.id} 
                className={cn(
                  "p-5 flex gap-4 transition-colors",
                  !notif.read ? "bg-blue-50/50" : "hover:bg-gray-50"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                  !notif.read ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"
                )}>
                  <Bell size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn("text-sm", !notif.read ? "text-gray-900 font-medium" : "text-gray-600")}>
                    {notif.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(notif.createdAt).toLocaleString()}
                  </p>
                </div>
                {!notif.read && (
                  <button 
                    onClick={() => markNotificationRead(notif.id)}
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 text-blue-600 transition-colors"
                    title="Mark as read"
                  >
                    <Check size={18} />
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-8 text-center text-gray-500">
            You don't have any notifications right now.
          </div>
        )}
      </div>
    </div>
  );
}
