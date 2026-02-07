import { useState, useEffect } from 'react';
import { subjectsAPI } from '../services/api';

const EditSubjectModal = ({ subject, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    subjectName: '',
    totalClasses: '',
    attendedClasses: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (subject) {
      setFormData({
        subjectName: subject.subjectName,
        totalClasses: subject.totalClasses.toString(),
        attendedClasses: subject.attendedClasses.toString(),
      });
    }
  }, [subject]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.subjectName.trim()) {
      setError('Subject name is required');
      return;
    }

    const totalClasses = parseInt(formData.totalClasses) || 0;
    const attendedClasses = parseInt(formData.attendedClasses) || 0;

    if (attendedClasses > totalClasses) {
      setError('Attended classes cannot exceed total classes');
      return;
    }

    if (totalClasses < 0 || attendedClasses < 0) {
      setError('Classes cannot be negative');
      return;
    }

    setLoading(true);
    try {
      await subjectsAPI.update(subject._id, {
        subjectName: formData.subjectName.trim(),
        totalClasses,
        attendedClasses,
      });
      onSuccess();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update subject');
    } finally {
      setLoading(false);
    }
  };

  if (!subject) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Edit Subject</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="subjectName" className="block text-sm font-medium text-gray-700 mb-2">
              Subject Name *
            </label>
            <input
              type="text"
              id="subjectName"
              name="subjectName"
              value={formData.subjectName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="totalClasses" className="block text-sm font-medium text-gray-700 mb-2">
              Total Classes Conducted
            </label>
            <input
              type="number"
              id="totalClasses"
              name="totalClasses"
              value={formData.totalClasses}
              onChange={handleChange}
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="attendedClasses"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Classes Attended
            </label>
            <input
              type="number"
              id="attendedClasses"
              name="attendedClasses"
              value={formData.attendedClasses}
              onChange={handleChange}
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Updating...' : 'Update Subject'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSubjectModal;

