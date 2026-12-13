
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  Clock,
  BookOpen,
  Code,
  Brain,
  ArrowRight,
} from "lucide-react";

function Tests() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:3005/api/tests",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTests(response.data.tests || []);
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load tests."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  const getIcon = (category) => {
    if (category === "Aptitude") return Brain;
    if (category === "Technical") return BookOpen;
    return Code;
  };

  if (loading) {
    return <p className="p-6 text-slate-500">Loading tests...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Mock Tests
        </h1>
        <p className="mt-2 text-slate-500">
          Practice aptitude and technical questions to prepare for placements.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">
          {error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {tests.map((test) => {
          const Icon = getIcon(test.category);

          return (
            <div
              key={test._id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Icon size={24} />
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                  Active
                </span>
              </div>

              <h2 className="mt-5 text-lg font-bold text-slate-900">
                {test.title}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {test.description}
              </p>

              <div className="mt-5 flex items-center gap-5 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {test.duration} min
                </span>

                <span className="flex items-center gap-2">
                  <ClipboardList size={16} />
                  {test.questions?.length || 0} Questions
                </span>
              </div>

              <div className="mt-4 text-sm font-medium text-slate-600">
                Category: {test.category}
              </div>

              <button
                onClick={() => navigate(`/tests/${test._id}`)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Start Test
                <ArrowRight size={18} />
              </button>
            </div>
          );
        })}
      </div>

      {!error && tests.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          No active tests available right now.
        </div>
      )}
    </div>
  );
}

export default Tests;
