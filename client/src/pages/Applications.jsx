
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  MapPin,
  CalendarDays,
  Loader2,
  FileText,
} from "lucide-react";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3005/api/applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load applications");
        }

        const data = await response.json();
        setApplications(data.applications || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusStyle = (status) => {
    const styles = {
      Applied: "bg-blue-50 text-blue-700",
      "Under Review": "bg-yellow-50 text-yellow-700",
      Shortlisted: "bg-green-50 text-green-700",
      Rejected: "bg-red-50 text-red-700",
    };

    return styles[status] || "bg-slate-100 text-slate-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          My Applications
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track your job applications and their status.
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Applications</p>
            <FileText className="text-indigo-600" />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {applications.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Shortlisted</p>
            <BriefcaseBusiness className="text-green-600" />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {applications.filter((app) => app.status === "Shortlisted").length}
          </h2>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-16 text-indigo-600">
          <Loader2 size={32} className="animate-spin" />
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Applications List */}
      {!loading && !error && (
        <div className="space-y-4">
          {applications.map((app) => {
            const job = app.job;

            return (
              <div
                key={app._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                {job ? (
                  <>
                    <div className="flex flex-col justify-between gap-4 sm:flex-row">
                      <div className="flex items-start gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                          <Building2 size={24} />
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-900">
                            {job.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-500">
                            {job.company}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`h-fit w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(app.status)}`}
                      >
                        {app.status}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <MapPin size={16} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        Applied:{" "}
                        {new Date(app.appliedAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-xs font-medium text-slate-500">
                        Application ID: {app._id}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-500">
                    Job details are no longer available.
                  </p>
                )}
              </div>
            );
          })}

          {applications.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
              <BriefcaseBusiness
                size={35}
                className="mx-auto text-slate-400"
              />
              <h3 className="mt-3 font-semibold text-slate-800">
                No applications yet
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Explore jobs and apply to your first opportunity.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Applications;
