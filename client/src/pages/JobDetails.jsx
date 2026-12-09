
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  CalendarDays,
  GraduationCap,
  Code,
  Loader2,
  Send,
  CheckCircle,
} from "lucide-react";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [applyMessage, setApplyMessage] = useState("");
  const [applyError, setApplyError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:3005/api/jobs/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) throw new Error("Job not found");

        const data = await response.json();
        setJob(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleApply = async () => {
    setApplying(true);
    setApplyMessage("");
    setApplyError("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:3005/api/applications/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ coverLetter }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Application failed");
      }

      setApplyMessage("Your application has been submitted successfully!");
      setCoverLetter("");
    } catch (err) {
      setApplyError(err.message);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-indigo-600">
        <Loader2 size={32} className="animate-spin" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="rounded-xl bg-red-50 p-6 text-red-600">
        {error || "Job not found"}
        <button onClick={() => navigate("/jobs")} className="ml-3 underline">
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <button
        onClick={() => navigate("/jobs")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft size={18} />
        Back to Jobs
      </button>

      {/* Job Header */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
            <Building2 size={32} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <p className="mt-1 text-indigo-100">{job.company}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-white/15 px-4 py-2">
            {job.jobType}
          </span>
          <span className="rounded-full bg-white/15 px-4 py-2">
            {job.status}
          </span>
        </div>
      </div>

      {/* Job Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: MapPin, label: "Location", value: job.location },
          { icon: IndianRupee, label: "Salary", value: job.salary },
          { icon: BriefcaseBusiness, label: "Job Type", value: job.jobType },
          {
            icon: CalendarDays,
            label: "Application Deadline",
            value: job.deadline
              ? new Date(job.deadline).toLocaleDateString("en-IN")
              : "Not specified",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <Icon size={20} className="text-indigo-600" />
              <p className="mt-3 text-xs text-slate-500">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Description */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Job Description</h2>
        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
          {job.description}
        </p>
      </section>

      {/* Eligibility */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-900">
            Eligibility Criteria
          </h2>
        </div>

        <p className="mt-4 text-sm leading-7 text-slate-600">
          {job.eligibility || "No specific eligibility details provided."}
        </p>

        <p className="mt-3 text-sm font-medium text-slate-700">
          Minimum CGPA: {job.minCGPA}
        </p>
      </section>

      {/* Skills */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <Code className="text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-900">Required Skills</h2>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(job.requiredSkills || []).map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Apply Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Apply for this Position
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Introduce yourself and explain why you are suitable for this role.
        </p>

        <textarea
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder="Write your cover letter here..."
          rows={5}
          maxLength={2000}
          className="mt-5 w-full rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-indigo-500"
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {coverLetter.length}/2000 characters
        </p>

        {applyMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle size={20} />
            {applyMessage}
          </div>
        )}

        {applyError && (
          <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {applyError}
          </p>
        )}

        <button
          onClick={handleApply}
          disabled={applying || job.status !== "Active"}
          className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {applying ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}
          {applying ? "Submitting..." : "Apply Now"}
        </button>
      </section>
    </div>
  );
}

export default JobDetails;
