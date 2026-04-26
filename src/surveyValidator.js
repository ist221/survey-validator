class SurveyValidator {
  validateTitle(title) {
    if (!title || typeof title !== 'string') return false;
    const trimmed = title.trim();
    return trimmed.length >= 3 && trimmed.length <= 200;
  }

  validateQuestionCount(questions) {
    if (!Array.isArray(questions)) return false;
    return questions.length >= 1 && questions.length <= 50;
  }

  validateOptions(options) {
    if (!Array.isArray(options)) return false;
    if (options.length < 2 || options.length > 10) return false;
    return options.every(
      o => typeof o === 'string' && o.trim().length >= 1 && o.trim().length <= 500
    );
  }

  validateDates(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return false;
    return end > start;
  }

  validateEmail(email) {
    if (!email || typeof email !== 'string') return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  calculateResponseRate(responded, total) {
    if (total <= 0 || responded < 0 || responded > total) return null;
    return Math.round((responded / total) * 100);
  }
}

module.exports = SurveyValidator;
