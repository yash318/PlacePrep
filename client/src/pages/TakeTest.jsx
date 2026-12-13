
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Clock, ArrowLeft, ArrowRight } from "lucide-react";

function TakeTest() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [test, setTest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [answers, setAnswers] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState(null);
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        const fetchTest = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `http://localhost:3005/api/tests/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setTest(response.data.test);
                setTimeLeft(response.data.test.duration * 60);
            } catch (error) {
                setError(
                    error.response?.data?.message || "Unable to load test."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTest();
    }, [id]);

    const handleAnswer = (questionIndex, selectedAnswer) => {
        setAnswers((prev) => ({
            ...prev,
            [questionIndex]: selectedAnswer,
        }));
    };
    const handleSubmit = async () => {
        if (submitting || result) return;

        try {
            setSubmitting(true);
            setError("");

            const token = localStorage.getItem("token");

            const formattedAnswers = Object.entries(answers).map(
                ([questionIndex, selectedAnswer]) => ({
                    questionIndex: Number(questionIndex),
                    selectedAnswer,
                })
            );

            const response = await axios.post(
                `http://localhost:3005/api/tests/${id}/submit`,
                { answers: formattedAnswers },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setResult(response.data.result);
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to submit test."
            );
        } finally {
            setSubmitting(false);
        }
    };
    useEffect(() => {
        if (!test || timeLeft <= 0 || result || submitting) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [test, timeLeft, result, submitting]);
    useEffect(() => {
        if (test && timeLeft === 0 && !result && !submitting) {
            handleSubmit();
        }
    }, [test, timeLeft, result, submitting]);

    if (loading) {
        return <p className="p-6 text-slate-500">Loading test...</p>;
    }

    if (error || !test) {
        return (
            <div className="p-6 text-red-600">
                {error || "Test not found."}
                <button
                    onClick={() => navigate("/tests")}
                    className="ml-3 underline"
                >
                    Back to Tests
                </button>
            </div>
        );
    }
    if (result) {
        return (
            <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                    🎉
                </div>

                <h1 className="mt-5 text-2xl font-bold text-slate-900">
                    Test Completed!
                </h1>

                <p className="mt-2 text-slate-500">
                    Your test has been submitted successfully.
                </p>

                <div className="mt-7 rounded-xl bg-indigo-50 p-6">
                    <p className="text-sm text-indigo-600">Your Score</p>

                    <h2 className="mt-2 text-4xl font-bold text-indigo-700">
                        {result.score} / {result.totalMarks}
                    </h2>

                    <p className="mt-2 font-semibold text-slate-700">
                        {result.percentage}% Accuracy
                    </p>
                </div>

                <button
                    onClick={() => navigate("/tests")}
                    className="mt-7 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                >
                    Back to Tests
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <button
                onClick={() => navigate("/tests")}
                className="flex items-center gap-2 text-sm font-medium text-indigo-600"
            >
                <ArrowLeft size={18} />
                Back to Tests
            </button>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-bold text-slate-900">
                    {test.title}
                </h1>

                <p className="mt-2 text-slate-500">
                    {test.description}
                </p>
                <div className="mt-5 flex items-center gap-2 font-bold text-indigo-600">
                    <Clock size={20} />
                    Time Left: {Math.floor(timeLeft / 60)
                        .toString()
                        .padStart(2, "0")}:
                    {(timeLeft % 60).toString().padStart(2, "0")}
                </div>

                <div className="mt-5 flex gap-6 text-sm text-slate-600">
                    <span className="flex items-center gap-2">
                        <Clock size={17} />
                        {test.duration} minutes
                    </span>

                    <span>{test.questions.length} Questions</span>
                </div>
            </div>

            {test.questions.map((question, index) => (
                <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                    <h2 className="font-semibold text-slate-900">
                        Q{index + 1}. {question.question}
                    </h2>

                    <div className="mt-5 space-y-3">
                        {question.options.map((option, optionIndex) => (
                            <label
                                key={optionIndex}
                                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${answers[index] === optionIndex
                                    ? "border-indigo-500 bg-indigo-50"
                                    : "border-slate-200 hover:bg-slate-50"
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name={`question-${index}`}
                                    checked={answers[index] === optionIndex}
                                    onChange={() =>
                                        handleAnswer(index, optionIndex)
                                    }
                                    className="accent-indigo-600"
                                />

                                <span className="text-sm text-slate-700">
                                    {option}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>
            ))}

            <div className="flex justify-between rounded-2xl border border-slate-200 bg-white p-5">
                <span className="text-sm text-slate-500">
                    Answered: {Object.keys(answers).length} / {test.questions.length}
                </span>

                <button
                    onClick={handleSubmit}
                    disabled={submitting || Object.keys(answers).length === 0}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                    {submitting ? "Submitting..." : "Submit Test"}
                    <ArrowRight size={18} />
                </button>
            </div>
        </div>
    );
}

export default TakeTest;
