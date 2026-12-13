
import { useEffect, useState } from "react";
import axios from "axios";
import {
  History as HistoryIcon,
  Trophy,
  CalendarDays,
  ClipboardList,
} from "lucide-react";

function History() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:3005/api/test-attempts",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAttempts(response.data.attempts || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load test history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return <p className="p-6 text-slate-500">Loading history...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Test History
        </h1>
        <p className="mt-2 text-slate-500">
          Track your previous mock test attempts and performance.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">
          {error}
        </p>
      )}

      {!error && attempts.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <ClipboardList className="text-indigo-600" />
              <span className="text-sm text-slate-500">
                Total Attempts
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {attempts.length}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Trophy className="text-amber-500" />
              <span className="text-sm text-slate-500">
                Average Score
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {Math.round(
                attempts.reduce(
                  (sum, item) =>
                    sum +
                    (item.totalMarks > 0
                      ? (item.score / item.totalMarks) * 100
                      : 0),
                  0
                ) / attempts.length
              )}%
            </h2>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b p-5">
          <HistoryIcon className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">
            Previous Attempts
          </h2>
        </div>

        {attempts.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {attempts.map((attempt) => {
              const percentage =
                attempt.totalMarks > 0
                  ? Math.round(
                      (attempt.score / attempt.totalMarks) * 100
                    )
                  : 0;

              return (
                <div
                  key={attempt._id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {attempt.test?.title || "Test"}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {attempt.test?.category || "Category"}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      <CalendarDays size={14} />
                      {new Date(
                        attempt.submittedAt
                      ).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      <p className="font-bold text-slate-900">
                        {attempt.score}/{attempt.totalMarks}
                      </p>
                      <p className="text-xs text-slate-500">
                        {percentage}%
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        percentage >= 70
                          ? "bg-green-50 text-green-600"
                          : percentage >= 40
                          ? "bg-amber-50 text-amber-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {percentage >= 70
                        ? "Good"
                        : percentage >= 40
                        ? "Average"
                        : "Needs Improvement"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-10 text-center">
            <ClipboardList
              size={40}
              className="mx-auto text-slate-300"
            />
            <p className="mt-4 font-semibold text-slate-700">
              No test attempts yet
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Complete a mock test to see your results here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
