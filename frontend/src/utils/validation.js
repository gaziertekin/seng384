const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validatePersonForm(values) {
  const errors = [];

  if (!values.full_name.trim()) {
    errors.push("Full name cannot be empty.");
  }

  if (!values.email.trim()) {
    errors.push("Email cannot be empty.");
  } else if (!emailPattern.test(values.email.trim())) {
    errors.push("Please enter a valid email format.");
  }

  return errors;
}
