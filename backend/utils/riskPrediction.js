/**
 * Risk Prediction Logic for Attendance
 * Predicts when a student will fall below 75% attendance threshold
 */

const REQUIRED_ATTENDANCE = 75; // Minimum required attendance percentage
const WARNING_THRESHOLD = 80; // Warning threshold

/**
 * Calculate current attendance percentage
 */
function calculateAttendancePercentage(attendedClasses, totalClasses) {
  if (totalClasses === 0) return 100;
  return ((attendedClasses / totalClasses) * 100).toFixed(2);
}

/**
 * Calculate how many classes can be missed before falling below 75%
 */
function calculateClassesUntilRisk(attendedClasses, totalClasses) {
  if (totalClasses === 0) return { canMiss: 0, isAtRisk: false };

  const currentPercentage = parseFloat(calculateAttendancePercentage(attendedClasses, totalClasses));
  
  // If already below 75%, return 0
  if (currentPercentage < REQUIRED_ATTENDANCE) {
    return {
      canMiss: 0,
      isAtRisk: true,
      currentPercentage,
    };
  }

  // Calculate minimum required attended classes to maintain 75%
  const minRequiredAttended = Math.ceil(totalClasses * (REQUIRED_ATTENDANCE / 100));
  
  // Calculate how many more classes can be missed
  const canMiss = attendedClasses - minRequiredAttended;
  
  return {
    canMiss: Math.max(0, canMiss),
    isAtRisk: canMiss <= 2, // At risk if can miss 2 or fewer classes
    currentPercentage,
  };
}

/**
 * Calculate days until risk (assuming average classes per week)
 * This is a simplified calculation - can be enhanced with actual schedule data
 */
function calculateDaysUntilRisk(attendedClasses, totalClasses, classesPerWeek = 3) {
  const { canMiss, isAtRisk } = calculateClassesUntilRisk(attendedClasses, totalClasses);
  
  if (isAtRisk && canMiss === 0) {
    return { days: 0, isAtRisk: true };
  }

  // Estimate days based on classes per week
  const daysPerClass = 7 / classesPerWeek;
  const estimatedDays = Math.floor(canMiss * daysPerClass);
  
  return {
    days: estimatedDays,
    isAtRisk,
    canMiss,
  };
}

/**
 * Get risk level based on attendance percentage
 */
function getRiskLevel(attendancePercentage) {
  const percentage = parseFloat(attendancePercentage);
  
  if (percentage < REQUIRED_ATTENDANCE) {
    return 'critical';
  } else if (percentage < WARNING_THRESHOLD) {
    return 'high';
  } else if (percentage < 85) {
    return 'medium';
  } else {
    return 'low';
  }
}

/**
 * Generate smart suggestions based on attendance data
 */
function generateSuggestions(attendedClasses, totalClasses, subjectName) {
  const { canMiss, isAtRisk, currentPercentage } = calculateClassesUntilRisk(attendedClasses, totalClasses);
  const riskLevel = getRiskLevel(currentPercentage);
  const suggestions = [];

  if (riskLevel === 'critical') {
    suggestions.push({
      priority: 'high',
      message: `⚠️ Critical: Your attendance in ${subjectName} is below 75%. Attend all upcoming classes immediately.`,
    });
  } else if (riskLevel === 'high') {
    suggestions.push({
      priority: 'high',
      message: `⚠️ High Risk: You can miss only ${canMiss} more class(es) in ${subjectName}. Attend all upcoming classes.`,
    });
  } else if (isAtRisk) {
    suggestions.push({
      priority: 'medium',
      message: `📌 Medium Risk: You can miss ${canMiss} more class(es) in ${subjectName}. Prioritize attending this subject.`,
    });
  } else {
    suggestions.push({
      priority: 'low',
      message: `✅ Safe: Your attendance in ${subjectName} is good. You can miss ${canMiss} more class(es).`,
    });
  }

  // Add specific action items
  if (canMiss <= 5 && canMiss > 0) {
    suggestions.push({
      priority: 'medium',
      message: `💡 Action: Attend the next ${Math.min(canMiss + 2, 5)} classes of ${subjectName} to stay safe.`,
    });
  }

  return suggestions;
}

/**
 * Calculate overall attendance across all subjects
 */
function calculateOverallAttendance(subjects) {
  if (!subjects || subjects.length === 0) {
    return {
      overallPercentage: 100,
      totalClasses: 0,
      totalAttended: 0,
    };
  }

  const totalClasses = subjects.reduce((sum, subj) => sum + subj.totalClasses, 0);
  const totalAttended = subjects.reduce((sum, subj) => sum + subj.attendedClasses, 0);

  const overallPercentage = totalClasses === 0 
    ? 100 
    : ((totalAttended / totalClasses) * 100).toFixed(2);

  return {
    overallPercentage: parseFloat(overallPercentage),
    totalClasses,
    totalAttended,
    riskLevel: getRiskLevel(overallPercentage),
  };
}

module.exports = {
  calculateAttendancePercentage,
  calculateClassesUntilRisk,
  calculateDaysUntilRisk,
  getRiskLevel,
  generateSuggestions,
  calculateOverallAttendance,
  REQUIRED_ATTENDANCE,
  WARNING_THRESHOLD,
};

