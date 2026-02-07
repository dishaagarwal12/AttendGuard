const OverallStats = ({ overallAttendance }) => {
  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'critical':
        return 'bg-red-500';
      case 'high':
        return 'bg-orange-500';
      case 'medium':
        return 'bg-yellow-500';
      default:
        return 'bg-green-500';
    }
  };

  const getRiskText = (riskLevel) => {
    switch (riskLevel) {
      case 'critical':
        return 'Critical Risk';
      case 'high':
        return 'High Risk';
      case 'medium':
        return 'Medium Risk';
      default:
        return 'Low Risk';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Overall Attendance</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <p className="text-sm text-gray-600 mb-1">Overall Percentage</p>
          <p className="text-3xl font-bold text-gray-800">
            {overallAttendance.overallPercentage}%
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Total Classes</p>
          <p className="text-3xl font-bold text-gray-800">
            {overallAttendance.totalClasses}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Attended: {overallAttendance.totalAttended}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Risk Level</p>
          <div className="flex items-center gap-2">
            <div
              className={`w-4 h-4 rounded-full ${getRiskColor(overallAttendance.riskLevel)}`}
            ></div>
            <p className="text-lg font-semibold text-gray-800">
              {getRiskText(overallAttendance.riskLevel)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverallStats;

