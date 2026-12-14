
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  BriefcaseBusiness,
  ClipboardCheck,
  FileCheck2,
  Trophy,
  ArrowUpRight,
  Clock3,
  ChevronRight,
  Loader2,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:3005/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setDashboard(response.data.dashboard);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError(
          err.response?.data?.message || "Failed to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto animate-spin text-indigo-600" size={35} />
          <p className="mt-3 text-sm text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-semibold text-red-600">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const stats = [
    {
      title: "Applications",
      value: dashboard?.applications?.total ?? 0,
      change: "Total submitted",
      icon: BriefcaseBusiness,
    },
    {
      title: "Active Jobs",
      value: dashboard?.totalJobs ?? 0,
      change: "Available opportunities",
      icon: FileCheck2,
    },
    {
      title: "Tests Taken",
      value: dashboard?.totalTests ?? 0,
      change: "Completed tests",
      icon: ClipboardCheck,
    },
    {
      title: "Average Test Score",
      value: `${dashboard?.averageScore ?? 0}%`,
      change: "Across all attempts",
      icon: Trophy,
    },
  ];

  const applicationStats = dashboard?.applications || {};

  const applicationStatuses = [
    { label: "Applied", value: applicationStats.applied ?? 0 },
    { label: "Under Review", value: applicationStats.underReview ?? 0 },
    { label: "Shortlisted", value: applicationStats.shortlisted ?? 0 },
    { label: "Rejected", value: applicationStats.rejected ?? 0 },
  ];

  const activities = dashboard?.recentActivity || [];

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Shortlisted":
        return "bg-green-50 text-green-600";
      case "Rejected":
        return "bg-red-50 text-red-600";
      case "Under Review":
        return "bg-amber-50 text-amber-600";
      case "Completed":
        return "bg-blue-50 text-blue-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 text-white shadow-xl shadow-indigo-500/10 sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            Placement Journey
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Build your career,
            <br />
            one step at a time.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
            Track applications, prepare for assessments, manage your resume,
            and stay ahead throughout your placement journey.
          </p>

          <button
            onClick={() => navigate("/jobs")}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Explore Jobs
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 right-20 h-72 w-72 rounded-full bg-purple-400/10" />
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon size={21} />
                </div>

                <ArrowUpRight size={17} className="text-slate-300" />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <div className="mt-1">
                <p className="text-3xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </p>

                <span className="text-xs font-medium text-slate-500">
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main grid */}
      <section className="grid gap-6 xl:grid-cols-3">
        {/* Application Overview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Application Overview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Track the current status of your job applications.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {applicationStatuses.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-100 bg-slate-50 p-5"
              >
                <p className="text-sm font-medium text-slate-500">
                  {item.label}
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/applications")}
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View applications
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Profile Progress */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Profile Strength
            </h2>

            <span className="text-sm font-bold text-indigo-600">
              {dashboard?.profileStrength ?? 0}%
            </span>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
              style={{
                width: `${dashboard?.profileStrength ?? 0}%`,
              }}
            />
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            Complete your personal details, education, skills, and links to
            improve your profile strength.
          </p>

          <button
            onClick={() => navigate("/profile")}
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Complete profile
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Activity
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your latest applications and test attempts.
            </p>
          </div>

          <button
            onClick={() => navigate("/applications")}
            className="text-sm font-semibold text-indigo-600"
          >
            View applications
          </button>
        </div>

        {activities.length === 0 ? (
          <div className="p-10 text-center">
            <Clock3 className="mx-auto text-slate-300" size={35} />

            <p className="mt-3 font-semibold text-slate-700">
              No activity yet
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Apply for jobs or complete mock tests to see your activity here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activities.map((activity, index) => (
              <div
                key={`${activity.type}-${activity.title}-${index}`}
                className="flex items-center gap-4 p-5 transition hover:bg-slate-50"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  {activity.type === "Test" ? (
                    <ClipboardCheck size={20} />
                  ) : (
                    <BriefcaseBusiness size={20} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {activity.title}
                  </p>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {activity.subtitle} • {formatDate(activity.date)}
                  </p>
                </div>

                <span
                  className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${getStatusStyle(
                    activity.status
                  )}`}
                >
                  {activity.status}
                </span>

                <ChevronRight size={18} className="text-slate-300" />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
