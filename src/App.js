import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import JobList from "./components/JobList";
import JobForm from "./components/JobForm";

function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    const newJob = {
      ...job,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString().split("T")[0],
    };
    setJobs([...jobs, newJob]);
    setShowForm(false);
  };

  const updateJob = (updatedJob) => {
    setJobs(jobs.map((job) => (job.id === updatedJob.id ? updatedJob : job)));
    setShowForm(false);
    setEditingJob(null);
  };

  const deleteJob = (id) => {
    if (window.confirm("Delete this application?")) {
      setJobs(jobs.filter((job) => job.id !== id));
    }
  };

  const filteredJobs = jobs
    .filter((job) => filter === "all" || job.status === filter)
    .filter(
      (job) =>
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.position.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        onAddClick={() => setShowForm(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Dashboard jobs={jobs} />

        <div className="mb-4 flex gap-2 flex-wrap">
          {["all", "saved", "applied", "interview", "offer", "rejected"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg capitalize text-sm font-medium ${
                  filter === status
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {status}
              </button>
            ),
          )}
        </div>

        <JobList
          jobs={filteredJobs}
          onEdit={(job) => {
            setEditingJob(job);
            setShowForm(true);
          }}
          onDelete={deleteJob}
        />
      </div>

      {showForm && (
        <JobForm
          job={editingJob}
          onSave={editingJob ? updateJob : addJob}
          onClose={() => {
            setShowForm(false);
            setEditingJob(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
