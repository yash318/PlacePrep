
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Bell,
  CheckCheck,
  BriefcaseBusiness,
  FileCheck2,
  Info,
  Clock,
  RefreshCw,
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchNotifications = async () => {
    try {
      setError("");

      const response = await axios.get(
        "http://localhost:3005/api/notifications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNotifications(response.data.notifications || []);
      setUnreadCount(response.data.unreadCount || 0);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load notifications"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await axios.patch(
        `http://localhost:3005/api/notifications/${id}/read`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchNotifications();
    } catch (err) {
      setError("Failed to mark notification as read");
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.patch(
        "http://localhost:3005/api/notifications/read-all",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchNotifications();
    } catch (err) {
      setError("Failed to mark all notifications as read");
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "Application":
        return <BriefcaseBusiness size={20} />;
      case "Test":
        return <FileCheck2 size={20} />;
      case "Job":
        return <Bell size={20} />;
      default:
        return <Info size={20} />;
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Notifications
          </h1>
          <p className="mt-2 text-slate-500">
            Stay updated with placement activities.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchNotifications}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={16} />
            Mark all read
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <Bell size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Unread Notifications</p>
            <h2 className="text-2xl font-bold text-slate-900">
              {unreadCount}
            </h2>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
          Loading notifications...
        </div>
      ) : notifications.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <Bell size={36} className="mx-auto text-slate-300" />
          <h3 className="mt-4 font-semibold text-slate-800">
            No notifications yet
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            We'll notify you when something important happens.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification._id}
              className={`flex gap-4 rounded-2xl border p-5 transition ${
                notification.isRead
                  ? "border-slate-200 bg-white"
                  : "border-blue-200 bg-blue-50/50"
              }`}
            >
              <div className="h-fit rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                {getIcon(notification.type)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-900">
                    {notification.title}
                  </h3>

                  {!notification.isRead && (
                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                      New
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {notification.message}
                </p>

                <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                  <Clock size={14} />
                  {formatDate(notification.createdAt)}
                </p>
              </div>

              {!notification.isRead && (
                <button
                  onClick={() => markAsRead(notification._id)}
                  className="h-fit whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-100"
                >
                  Mark as read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
