function JobCard({ job, onEdit, onDelete }) {
  const statusColors = {
    saved: "bg-gray-100 text-gray-700",
    applied: "bg-yellow-100 text-yellow-700",
    interview: "bg-purple-100 text-purple-700",
    offer: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };

  const isDeadlineSoon = () => {
    if (!job.deadline) return false;
    const today = new Date();
    const deadline = new Date(job.deadline);
    const diff = (deadline - today) / (1000 * 60 * 60 * 24);
    return diff <= 3 && diff >= 0;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-gray-800">{job.company}</h3>
          <p className="text-sm text-gray-600">{job.position}</p>
        </div>
        <span
          className={`text-xs px-2 py-1 rounded-full capitalize font-medium ${statusColors[job.status]}`}
        >
          {job.status}
        </span>
      </div>

      {job.location && (
        <p className="text-xs text-gray-500 mb-1">📍 {job.location}</p>
      )}

      {job.deadline && (
        <p
          className={`text-xs mb-1 ${isDeadlineSoon() ? "text-red-500 font-medium" : "text-gray-500"}`}
        >
          ⏰ Deadline: {job.deadline} {isDeadlineSoon() && "— Soon!"}
        </p>
      )}

      {job.notes && (
        <p className="text-xs text-gray-500 mt-2 italic">"{job.notes}"</p>
      )}

      <div className="flex gap-2 mt-3">
        {job.jobUrl && (
          <a
            href={job.jobUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-blue-500 hover:underline"
          >
            View Posting
          </a>
        )}
        <button
          onClick={() => onEdit(job)}
          className="text-xs text-gray-500 hover:text-blue-500 ml-auto"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(job.id)}
          className="text-xs text-gray-500 hover:text-red-500"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default JobCard;
