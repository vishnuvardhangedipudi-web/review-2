function JobCard({ job }) {
    return (
      <div className="job-card">
        <h3>{job.title}</h3>
        <p>{job.description}</p>
        <button>Apply</button>
      </div>
    );
  }
  
  export default JobCard;