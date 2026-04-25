import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaEdit } from "react-icons/fa";

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "APPLIED",
    appliedDate: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API = "http://localhost:8084/jobs";

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setJobs(res.data);
    } catch {
      setError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post(API, form);
      }

      setForm({
        company: "",
        role: "",
        status: "APPLIED",
        appliedDate: ""
      });

      fetchJobs();
    } catch {
      setError("Save failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      fetchJobs();
    } catch {
      setError("Delete failed");
    }
  };

  const handleEdit = (job) => {
    setForm(job);
    setEditingId(job.id);
  };

  const filteredJobs = jobs.filter(
    (job) => filter === "ALL" || job.status === filter
  );

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Job Tracker</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <p>Loading...</p>}

      {/* FORM */}
      <div className="card p-3 mb-4 shadow-sm">
        <form onSubmit={handleSubmit} className="row g-2">
          <div className="col-md-3">
            <input className="form-control" name="company" placeholder="Company" value={form.company} onChange={handleChange} />
          </div>

          <div className="col-md-3">
            <input className="form-control" name="role" placeholder="Role" value={form.role} onChange={handleChange} />
          </div>

          <div className="col-md-2">
            <select className="form-select" name="status" value={form.status} onChange={handleChange}>
              <option>APPLIED</option>
              <option>INTERVIEW</option>
              <option>OFFER</option>
              <option>REJECTED</option>
            </select>
          </div>

          <div className="col-md-2">
            <input type="date" className="form-control" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
          </div>

          <div className="col-md-2">
            <button className="btn btn-primary w-100">
              {editingId ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>

      {/* FILTER */}
      <div className="mb-3">
        <select className="form-select w-25" onChange={(e) => setFilter(e.target.value)}>
          <option>ALL</option>
          <option>APPLIED</option>
          <option>INTERVIEW</option>
          <option>OFFER</option>
          <option>REJECTED</option>
        </select>
      </div>

      {/* JOB LIST */}
      <div className="row">
        {filteredJobs.map((job) => (
          <div key={job.id} className="col-md-6 mb-3">
            <div className="card p-3 shadow-sm">
              <h5>{job.company}</h5>
              <p className="mb-1">{job.role}</p>
              <span className="badge bg-secondary mb-2">{job.status}</span>
              <p>{new Date(job.appliedDate).toLocaleDateString()}</p>

              <div>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(job)}>
                  <FaEdit />
                </button>

                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(job.id)}>
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;