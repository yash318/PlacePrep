
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  CalendarDays,
  Building2,
  Loader2,
} from "lucide-react";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("token");

        const params = new URLSearchParams();
        if (search.trim()) params.append("search", search.trim());
        if (location.trim()) params.append("location", location.trim());
        if (jobType) params.append("jobType", jobType);

        const response = await fetch(
          `http://localhost:3005/api/jobs?${params.toString()}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load jobs");
        }

        const data = await response.json();
        setJobs(data.jobs || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchJobs, 300);

    return () => clearTimeout(timer);
  }, [search, location, jobType]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Explore Jobs
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Discover placement opportunities and find your next career move.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="relative md:col-span-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company or job title..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Filter by location"
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
          >
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Internship">Internship</option>
            <option value="Part-time">Part-time</option>
          </select>
        </div>
      </div>

      {/* Job Count */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-800">
          Available Opportunities
        </h2>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
          {jobs.length} Jobs Found
        </span>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-16 text-indigo-600">
          <Loader2 size={30} className="animate-spin" />
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Job Cards */}
      {!loading && !error && (
        <div className="grid gap-5 xl:grid-cols-2">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Building2 size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {job.title}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {job.company}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  {job.status}
                </span>
              </div>

              <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">
                {job.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  {job.location}
                </div>

                <div className="flex items-center gap-2">
                  <BriefcaseBusiness size={16} />
                  {job.jobType}
                </div>

                <div className="flex items-center gap-2">
                  <IndianRupee size={16} />
                  {job.salary}
                </div>

                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  {job.deadline
                    ? new Date(job.deadline).toLocaleDateString("en-IN")
                    : "Not specified"}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {(job.requiredSkills || []).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  Minimum CGPA: {job.minCGPA}
                </p>

                <button
                  onClick={() => navigate(`/jobs/${job._id}`)}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && jobs.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
          <BriefcaseBusiness
            size={35}
            className="mx-auto text-slate-400"
          />
          <h3 className="mt-3 font-semibold text-slate-800">
            No jobs found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try changing your search or filters.
          </p>
        </div>
      )}
    </div>
  );
}

export default Jobs;
