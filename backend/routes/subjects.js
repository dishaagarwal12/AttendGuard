const express = require('express');
const authMiddleware = require('../middleware/auth');
const subjectsDb = require('../db/subjects');
const {
  calculateAttendancePercentage,
  calculateClassesUntilRisk,
  calculateDaysUntilRisk,
  getRiskLevel,
  generateSuggestions,
  calculateOverallAttendance,
} = require('../utils/riskPrediction');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Get all subjects for the logged-in user
router.get('/', async (req, res) => {
  try {
    const subjects = await subjectsDb.listByUserId(req.user._id);
    
    // Enrich with risk prediction data
    const enrichedSubjects = subjects.map((subject) => {
      const attendancePercentage = calculateAttendancePercentage(
        subject.attendedClasses,
        subject.totalClasses
      );
      const { canMiss, isAtRisk } = calculateClassesUntilRisk(
        subject.attendedClasses,
        subject.totalClasses
      );
      const { days } = calculateDaysUntilRisk(
        subject.attendedClasses,
        subject.totalClasses
      );
      const riskLevel = getRiskLevel(attendancePercentage);
      const suggestions = generateSuggestions(
        subject.attendedClasses,
        subject.totalClasses,
        subject.subjectName
      );

      return {
        _id: subject.id,
        subjectName: subject.subjectName,
        totalClasses: subject.totalClasses,
        attendedClasses: subject.attendedClasses,
        attendancePercentage: parseFloat(attendancePercentage),
        riskLevel,
        canMissClasses: canMiss,
        daysUntilRisk: days,
        isAtRisk,
        suggestions,
        createdAt: subject.createdAt,
        updatedAt: subject.updatedAt,
      };
    });

    // Calculate overall attendance
    const overallAttendance = calculateOverallAttendance(subjects);

    res.json({
      subjects: enrichedSubjects,
      overallAttendance,
    });
  } catch (error) {
    console.error('Get subjects error:', error);
    res.status(500).json({ message: 'Server error fetching subjects' });
  }
});

// Get single subject
router.get('/:id', async (req, res) => {
  try {
    const subject = await subjectsDb.findByIdForUser(req.params.id, req.user._id);

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    const attendancePercentage = calculateAttendancePercentage(
      subject.attendedClasses,
      subject.totalClasses
    );
    const { canMiss, isAtRisk } = calculateClassesUntilRisk(
      subject.attendedClasses,
      subject.totalClasses
    );
    const { days } = calculateDaysUntilRisk(
      subject.attendedClasses,
      subject.totalClasses
    );
    const riskLevel = getRiskLevel(attendancePercentage);
    const suggestions = generateSuggestions(
      subject.attendedClasses,
      subject.totalClasses,
      subject.subjectName
    );

    res.json({
      _id: subject.id,
      subjectName: subject.subjectName,
      totalClasses: subject.totalClasses,
      attendedClasses: subject.attendedClasses,
      attendancePercentage: parseFloat(attendancePercentage),
      riskLevel,
      canMissClasses: canMiss,
      daysUntilRisk: days,
      isAtRisk,
      suggestions,
      createdAt: subject.createdAt,
      updatedAt: subject.updatedAt,
    });
  } catch (error) {
    console.error('Get subject error:', error);
    res.status(500).json({ message: 'Server error fetching subject' });
  }
});

// Create new subject
router.post('/', async (req, res) => {
  try {
    const { subjectName, totalClasses, attendedClasses } = req.body;

    // Validation
    if (!subjectName) {
      return res.status(400).json({ message: 'Subject name is required' });
    }

    const subject = await subjectsDb.createSubject({
      userId: req.user._id,
      subjectName: subjectName.trim(),
      totalClasses: totalClasses || 0,
      attendedClasses: attendedClasses || 0,
    });

    const attendancePercentage = calculateAttendancePercentage(
      subject.attendedClasses,
      subject.totalClasses
    );
    const { canMiss, isAtRisk } = calculateClassesUntilRisk(
      subject.attendedClasses,
      subject.totalClasses
    );
    const { days } = calculateDaysUntilRisk(
      subject.attendedClasses,
      subject.totalClasses
    );
    const riskLevel = getRiskLevel(attendancePercentage);
    const suggestions = generateSuggestions(
      subject.attendedClasses,
      subject.totalClasses,
      subject.subjectName
    );

    res.status(201).json({
      _id: subject.id,
      subjectName: subject.subjectName,
      totalClasses: subject.totalClasses,
      attendedClasses: subject.attendedClasses,
      attendancePercentage: parseFloat(attendancePercentage),
      riskLevel,
      canMissClasses: canMiss,
      daysUntilRisk: days,
      isAtRisk,
      suggestions,
      createdAt: subject.createdAt,
      updatedAt: subject.updatedAt,
    });
  } catch (error) {
    console.error('Create subject error:', error);
    res.status(500).json({ message: 'Server error creating subject' });
  }
});

// Update subject
router.put('/:id', async (req, res) => {
  try {
    const { subjectName, totalClasses, attendedClasses } = req.body;

    const existing = await subjectsDb.findByIdForUser(req.params.id, req.user._id);

    if (!existing) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    const subject = await subjectsDb.updateSubject({
      id: req.params.id,
      userId: req.user._id,
      subjectName,
      totalClasses,
      attendedClasses,
    });

    const attendancePercentage = calculateAttendancePercentage(
      subject.attendedClasses,
      subject.totalClasses
    );
    const { canMiss, isAtRisk } = calculateClassesUntilRisk(
      subject.attendedClasses,
      subject.totalClasses
    );
    const { days } = calculateDaysUntilRisk(
      subject.attendedClasses,
      subject.totalClasses
    );
    const riskLevel = getRiskLevel(attendancePercentage);
    const suggestions = generateSuggestions(
      subject.attendedClasses,
      subject.totalClasses,
      subject.subjectName
    );

    res.json({
      _id: subject.id,
      subjectName: subject.subjectName,
      totalClasses: subject.totalClasses,
      attendedClasses: subject.attendedClasses,
      attendancePercentage: parseFloat(attendancePercentage),
      riskLevel,
      canMissClasses: canMiss,
      daysUntilRisk: days,
      isAtRisk,
      suggestions,
      createdAt: subject.createdAt,
      updatedAt: subject.updatedAt,
    });
  } catch (error) {
    console.error('Update subject error:', error);
    res.status(500).json({ message: 'Server error updating subject' });
  }
});

// Delete subject
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await subjectsDb.deleteSubject({ id: req.params.id, userId: req.user._id });
    if (!deleted) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    console.error('Delete subject error:', error);
    res.status(500).json({ message: 'Server error deleting subject' });
  }
});

module.exports = router;

