// ============================================================================
// UTILS/VALIDATORS.JS - Input Validation Utilities
// ============================================================================
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  const minLength = 6;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (password.length < minLength) {
    return {
      isValid: false,
      message: `Password must be at least ${minLength} characters`,
    };
  }

  // Optional: Enforce strong password requirements
  if (process.env.REQUIRE_STRONG_PASSWORD === 'true') {
    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
      return {
        isValid: false,
        message: 'Password must contain uppercase, lowercase, and numbers',
      };
    }
  }

  return { isValid: true };
};

module.exports = { validateEmail, validatePassword };