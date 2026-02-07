const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  subjectName: {
    type: String,
    required: [true, 'Subject name is required'],
    trim: true,
  },
  totalClasses: {
    type: Number,
    required: [true, 'Total classes is required'],
    min: [0, 'Total classes cannot be negative'],
    default: 0,
  },
  attendedClasses: {
    type: Number,
    required: [true, 'Attended classes is required'],
    min: [0, 'Attended classes cannot be negative'],
    default: 0,
  },
}, {
  timestamps: true,
});

// Virtual for attendance percentage
subjectSchema.virtual('attendancePercentage').get(function () {
  if (this.totalClasses === 0) return 100;
  return ((this.attendedClasses / this.totalClasses) * 100).toFixed(2);
});

// Ensure attendedClasses doesn't exceed totalClasses
subjectSchema.pre('save', function (next) {
  if (this.attendedClasses > this.totalClasses) {
    this.attendedClasses = this.totalClasses;
  }
  next();
});

module.exports = mongoose.model('Subject', subjectSchema);

