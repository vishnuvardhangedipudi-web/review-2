import { useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [job, setJob] = useState({ title: "", description: "" });

  const postJob = async () => {
    try {
      await API.post("/jobs", job);
      alert("Job Posted");
    } catch {
      alert("Error posting job");
    }
  };

  return (
    <div className="dashboard">
      <h2>Post Job</h2>

      <input placeholder="Title"
        onChange={e => setJob({...job, title:e.target.value})} />

      <input placeholder="Description"
        onChange={e => setJob({...job, description:e.target.value})} />

      <button onClick={postJob}>Post Job</button>
    </div>
  );
}

export default AdminDashboard;