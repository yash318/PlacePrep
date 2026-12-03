
import { useEffect, useState } from "react";
import { UserRound, GraduationCap, Code, Save, Loader2 } from "lucide-react";

const API = "http://localhost:3005/api/profile";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    branch: "",
    semester: "",
    graduationYear: "",
    cgpa: "",
    skills: [],
    bio: "",
    linkedin: "",
    github: "",
  });

  const [skillsText, setSkillsText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(API, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error("Could not load profile");

        const data = await response.json();

        setProfile({
          ...profile,
          ...data,
          semester: data.semester ?? "",
          graduationYear: data.graduationYear ?? "",
          cgpa: data.cgpa ?? "",
        });

        setSkillsText((data.skills || []).join(", "));
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (profile.cgpa !== "" && (Number(profile.cgpa) < 0 || Number(profile.cgpa) > 10)) {
      setMessage("CGPA must be between 0 and 10.");
      return;
    }

    if (profile.semester !== "" && (Number(profile.semester) < 1 || Number(profile.semester) > 12)) {
      setMessage("Please enter a valid semester.");
      return;
    }

    if (profile.graduationYear !== "" && (Number(profile.graduationYear) < 2020 || Number(profile.graduationYear) > 2040)) {
      setMessage("Please enter a valid graduation year.");
      return;
    }
    if (!profile.name.trim()) {
      setMessage("Name is required.");
      return;
    }
    setSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(API, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...profile,
          semester: profile.semester === "" ? null : Number(profile.semester),
          graduationYear:
            profile.graduationYear === ""
              ? null
              : Number(profile.graduationYear),
          cgpa: profile.cgpa === "" ? null : Number(profile.cgpa),
          skills: skillsText
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      setProfile(data.user);
      setSkillsText((data.user.skills || []).join(", "));
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const Field = ({ label, name, type = "text" }) => (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        className={inputClass}
        type={type}
        name={name}
        value={profile[name] ?? ""}
        onChange={handleChange}
      />
    </div>
  );

  if (loading) {
    return <div className="p-10 text-slate-500">Loading profile...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your personal and academic information.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Header */}
        <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
              <UserRound size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold">
                {profile.name || "Student Name"}
              </h2>
              <p className="text-sm text-indigo-100">
                {profile.email}
              </p>
              <p className="mt-1 text-xs text-indigo-100">
                Student Account
              </p>
            </div>
          </div>
        </div>

        {/* Personal Details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-5 flex items-center gap-3">
            <UserRound className="text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Personal Information
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full Name" name="name" />
            <Field label="Email Address" name="email" />
            <Field label="Phone Number" name="phone" />
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Email is displayed for reference and cannot be changed here.
          </p>
        </section>

        {/* Academic Details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-5 flex items-center gap-3">
            <GraduationCap className="text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Academic Information
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="College / University" name="college" />
            <Field label="Branch" name="branch" />
            <Field label="Current Semester" name="semester" type="number" />
            <Field label="Graduation Year" name="graduationYear" type="number" />
            <Field label="CGPA" name="cgpa" type="number" />
          </div>
        </section>

        {/* Skills */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-5 flex items-center gap-3">
            <Code className="text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Professional Information
            </h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Technical Skills
              </label>
              <input
                className={inputClass}
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="React, Node.js, MongoDB, Java"
              />
              <p className="mt-1 text-xs text-slate-400">
                Separate skills using commas.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Short Bio
              </label>
              <textarea
                className={inputClass}
                rows="3"
                name="bio"
                value={profile.bio || ""}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="LinkedIn URL" name="linkedin" />
              <Field label="GitHub URL" name="github" />
            </div>
          </div>
        </section>

        {message && (
          <p className="rounded-xl bg-indigo-50 p-3 text-sm text-indigo-700">
            {message}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;
