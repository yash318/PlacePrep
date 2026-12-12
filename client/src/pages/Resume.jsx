
import { useEffect, useState } from "react";
import axios from "axios";

function Resume() {
  const [activeTab, setActiveTab] = useState("personal");

  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([
    { name: "", technologies: "", description: "" },
  ]);

  const [experiences, setExperiences] = useState([
    { company: "", role: "", duration: "", description: "" },
  ]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:3005/api/profile",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setProfile(response.data.profile || response.data);
        const resumeResponse = await axios.get(
          "http://localhost:3005/api/resume",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setProjects(resumeResponse.data.resume.projects || []);
        setExperiences(resumeResponse.data.resume.experiences || []);
      } catch {
        setError("Unable to load profile details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Profile handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  // Project handlers
  const handleProjectChange = (index, e) => {
    const { name, value } = e.target;

    setProjects((prev) =>
      prev.map((project, i) =>
        i === index ? { ...project, [name]: value } : project
      )
    );
  };

  const addProject = () => {
    setProjects((prev) => [
      ...prev,
      { name: "", technologies: "", description: "" },
    ]);
  };

  const removeProject = (index) => {
    setProjects((prev) => prev.filter((_, i) => i !== index));
  };

  // Experience handlers
  const handleExperienceChange = (index, e) => {
    const { name, value } = e.target;

    setExperiences((prev) =>
      prev.map((experience, i) =>
        i === index ? { ...experience, [name]: value } : experience
      )
    );
  };

  const addExperience = () => {
    setExperiences((prev) => [
      ...prev,
      { company: "", role: "", duration: "", description: "" },
    ]);
  };

  const removeExperience = (index) => {
    setExperiences((prev) => prev.filter((_, i) => i !== index));
  };
  const handleSaveResume = async () => {
    try {
      setSaving(true);
      setSaveMessage("");

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:3005/api/resume",
        {
          projects,
          experiences,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSaveMessage("Resume saved successfully!");
    } catch (error) {
      setSaveMessage(
        error.response?.data?.message || "Failed to save resume."
      );
    } finally {
      setSaving(false);
    }
  };
  const tabs = [
    "personal",
    "education",
    "skills",
    "projects",
    "experience",
    "preview",
  ];

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const renderInput = (label, name, type = "text") => (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={profile[name] ?? ""}
        onChange={handleChange}
        className={inputClass}
        placeholder={`Enter ${label.toLowerCase()}`}
      />
    </div>
  );

  // Live Resume Preview
  const ResumePreview = () => (
    <div className="rounded-xl border border-slate-300 bg-white p-8 text-slate-800 shadow-sm">

      <div className="border-b-2 border-slate-800 pb-4 text-center">
        <h1 className="text-2xl font-bold">
          {profile.name || "Your Name"}
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          {[
            profile.email,
            profile.phone,
            profile.linkedin,
            profile.github,
          ]
            .filter(Boolean)
            .join(" | ")}
        </p>
      </div>

      <section className="mt-5">
        <h2 className="border-b pb-1 font-bold uppercase">
          Education
        </h2>

        <p className="mt-2 font-semibold">
          {profile.college || "College Name"}
        </p>

        <p className="text-sm">
          {profile.branch || "Branch"} | Semester: {profile.semester || "-"}
        </p>

        <p className="text-sm">
          CGPA: {profile.cgpa ?? "-"} | Graduation: {profile.graduationYear || "-"}
        </p>
      </section>

      <section className="mt-5">
        <h2 className="border-b pb-1 font-bold uppercase">
          Technical Skills
        </h2>

        <p className="mt-2 text-sm">
          {Array.isArray(profile.skills)
            ? profile.skills.filter(Boolean).join(", ")
            : profile.skills || "Add your skills"}
        </p>
      </section>

      <section className="mt-5">
        <h2 className="border-b pb-1 font-bold uppercase">
          Projects
        </h2>

        {projects
          .filter((p) => p.name || p.description)
          .map((project, index) => (
            <div key={index} className="mt-3">
              <p className="font-semibold">{project.name}</p>
              <p className="text-sm">{project.technologies}</p>
              <p className="text-sm">{project.description}</p>
            </div>
          ))}
      </section>

      <section className="mt-5">
        <h2 className="border-b pb-1 font-bold uppercase">
          Experience
        </h2>

        {experiences
          .filter((e) => e.company || e.role || e.description)
          .map((experience, index) => (
            <div key={index} className="mt-3">
              <p className="font-semibold">
                {experience.role}
                {experience.company && ` - ${experience.company}`}
              </p>

              <p className="text-sm">{experience.duration}</p>
              <p className="text-sm">{experience.description}</p>
            </div>
          ))}
      </section>
    </div>
  );

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Resume Builder
        </h1>

        <p className="mt-2 text-slate-500">
          Create and manage your placement-ready resume.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">

        <h2 className="text-lg font-semibold text-slate-800">
          Build Your Resume
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Complete each section to create your professional resume.
        </p>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-4 py-2 text-sm font-medium capitalize ${activeTab === tab
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
            >
              {tab === "preview" ? "Live Preview" : tab}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-slate-50 p-6">

          {loading ? (
            <p className="text-slate-500">Loading profile...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : activeTab === "preview" ? (
            <div>
              <div className="flex gap-3">
                <button
                  onClick={handleSaveResume}
                  disabled={saving}
                  className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Resume"}
                </button>

                <button
                  onClick={() => window.print()}
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Download PDF
                </button>
              </div>
              {saveMessage && (
                <p className="mb-4 text-sm font-medium text-emerald-600">
                  {saveMessage}
                </p>
              )}

              <div id="resume-preview">
                <ResumePreview />
              </div>
            </div>

          ) : (

            <div className="space-y-5">

              <h3 className="text-lg font-semibold capitalize text-slate-800">
                {activeTab} Details
              </h3>

              {/* Personal Information */}
              {activeTab === "personal" && (
                <div className="grid gap-5 md:grid-cols-2">
                  {renderInput("Full Name", "name")}
                  {renderInput("Email", "email", "email")}
                  {renderInput("Phone", "phone")}
                  {renderInput("LinkedIn URL", "linkedin")}
                  {renderInput("GitHub URL", "github")}
                </div>
              )}

              {/* Education */}
              {activeTab === "education" && (
                <div className="grid gap-5 md:grid-cols-2">
                  {renderInput("College", "college")}
                  {renderInput("Branch", "branch")}
                  {renderInput("Semester", "semester", "number")}
                  {renderInput("CGPA", "cgpa", "number")}
                  {renderInput("Graduation Year", "graduationYear", "number")}
                </div>
              )}

              {/* Skills */}
              {activeTab === "skills" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Technical Skills (comma separated)
                  </label>

                  <textarea
                    value={
                      Array.isArray(profile.skills)
                        ? profile.skills.join(", ")
                        : profile.skills || ""
                    }
                    onChange={(e) =>
                      setProfile((prev) => ({
                        ...prev,
                        skills: e.target.value.split(",").map((s) => s.trim()),
                      }))
                    }
                    rows={4}
                    className={inputClass}
                    placeholder="React, JavaScript, Node.js, MongoDB"
                  />
                </div>
              )}

              {/* Projects */}
              {activeTab === "projects" && (
                <div className="space-y-5">

                  {projects.map((project, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 bg-white p-5"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="font-semibold text-slate-800">
                          Project {index + 1}
                        </h4>

                        {projects.length > 1 && (
                          <button
                            onClick={() => removeProject(index)}
                            className="text-sm font-medium text-red-500 hover:text-red-700"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="space-y-4">
                        <input
                          name="name"
                          value={project.name}
                          onChange={(e) => handleProjectChange(index, e)}
                          placeholder="Project name"
                          className={inputClass}
                        />

                        <input
                          name="technologies"
                          value={project.technologies}
                          onChange={(e) => handleProjectChange(index, e)}
                          placeholder="Technologies (MERN, React, Node.js)"
                          className={inputClass}
                        />

                        <textarea
                          name="description"
                          value={project.description}
                          onChange={(e) => handleProjectChange(index, e)}
                          placeholder="Describe your project and its features..."
                          rows={3}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addProject}
                    className="rounded-lg bg-indigo-50 px-4 py-2.5 font-medium text-indigo-600 hover:bg-indigo-100"
                  >
                    + Add Another Project
                  </button>
                </div>
              )}

              {/* Experience */}
              {activeTab === "experience" && (
                <div className="space-y-5">

                  {experiences.map((experience, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 bg-white p-5"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="font-semibold text-slate-800">
                          Experience {index + 1}
                        </h4>

                        {experiences.length > 1 && (
                          <button
                            onClick={() => removeExperience(index)}
                            className="text-sm font-medium text-red-500"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="space-y-4">
                        <input
                          name="company"
                          value={experience.company}
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Company name"
                          className={inputClass}
                        />

                        <input
                          name="role"
                          value={experience.role}
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Job role / Internship position"
                          className={inputClass}
                        />

                        <input
                          name="duration"
                          value={experience.duration}
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Duration (e.g. June 2026 - August 2026)"
                          className={inputClass}
                        />

                        <textarea
                          name="description"
                          value={experience.description}
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Describe your responsibilities and achievements..."
                          rows={3}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addExperience}
                    className="rounded-lg bg-indigo-50 px-4 py-2.5 font-medium text-indigo-600 hover:bg-indigo-100"
                  >
                    + Add Experience
                  </button>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Resume;
