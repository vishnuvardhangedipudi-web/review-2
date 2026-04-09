import { useEffect, useState } from "react";
import API from "../services/api";

function StudentDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get("/jobs")
      .then(res => setJobs(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="dashboard">
      <h2>Available Jobs</h2>

      <div className="job-list">
        {jobs.map(job => (
          <div className="job-card" key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <button>Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentDashboard;