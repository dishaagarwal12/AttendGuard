const SubjectCard = ({ subject, onEdit, onDelete }) => {
  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'critical':
        return '🚨';
      case 'high':
        return '⚠️';
      case 'medium':
        return '📌';
      default:
        return '✅';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{subject.subjectName}</h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium border ${getRiskColor(
            subject.riskLevel
          )}`}
        >
          {getRiskIcon(subject.riskLevel)} {subject.riskLevel.toUpperCase()}
        </span>
      </div>

      {/* Attendance Stats */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Attendance</span>
          <span className="text-lg font-bold text-gray-800">
            {subject.attendancePercentage}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              subject.attendancePercentage >= 75
                ? 'bg-green-500'
                : subject.attendancePercentage >= 60
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(subject.attendancePercentage, 100)}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {subject.attendedClasses} / {subject.totalClasses} classes
        </p>
      </div>

      {/* Risk Info */}
      {subject.isAtRisk && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800 font-medium">
            ⚠️ At Risk: Can miss only {subject.canMissClasses} more class(es)
          </p>
          {subject.daysUntilRisk > 0 && (
            <p className="text-xs text-red-600 mt-1">
              Estimated {subject.daysUntilRisk} days until risk
            </p>
          )}
        </div>
      )}

      {/* Suggestions */}
      {subject.suggestions && subject.suggestions.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-medium text-gray-700 mb-2">Suggestions:</p>
          <ul className="space-y-1">
            {subject.suggestions.slice(0, 2).map((suggestion, idx) => (
              <li key={idx} className="text-xs text-gray-600">
                • {suggestion.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4 pt-4 border-t">
        <button
          onClick={() => onEdit(subject)}
          className="flex-1 px-3 py-2 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(subject._id)}
          className="flex-1 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default SubjectCard;

