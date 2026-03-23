const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePersonPayload(payload = {}) {
  const issues = [];
  const normalizedName = String(payload.full_name || "").trim();
  const normalizedEmail = String(payload.email || "").trim().toLowerCase();

  if (!normalizedName) {
    issues.push("Full name is required.");
  }

  if (!normalizedEmail) {
    issues.push("Email is required.");
  } else if (!emailPattern.test(normalizedEmail)) {
    issues.push("Please provide a valid email address.");
  }

  return {
    issues,
    normalizedData: {
      full_name: normalizedName,
      email: normalizedEmail
    }
  };
}

module.exports = {
  validatePersonPayload,
  emailPattern
};
