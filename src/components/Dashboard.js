function Dashboard({ jobs }) {
  const counts = {
    total: jobs.length,
    saved: jobs.filter((j) => j.status === "saved").length,
    applied: jobs.filter((j) => j.status === "applied").length,
    interview: jobs.filter((j) => j.status === "interview").length,
    offer: jobs.filter((j) => j.status === "offer").length,
    rejected: jobs.filter((j) => j.status === "rejected").length,
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
      <div className="bg-white rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-blue-600">{counts.total}</p>
        <p className="text-sm text-gray-500">Total</p>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-gray-600">{counts.saved}</p>
        <p className="text-sm text-gray-500">Saved</p>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-yellow-600">{counts.applied}</p>
        <p className="text-sm text-gray-500">Applied</p>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-purple-600">{counts.interview}</p>
        <p className="text-sm text-gray-500">Interview</p>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-green-600">{counts.offer}</p>
        <p className="text-sm text-gray-500">Offer</p>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-sm text-center">
        <p className="text-2xl font-bold text-red-600">{counts.rejected}</p>
        <p className="text-sm text-gray-500">Rejected</p>
      </div>
    </div>
  );
}

export default Dashboard;
