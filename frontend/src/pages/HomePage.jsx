import { useState } from "react";
import { createPerson } from "../api/personApi";
import { validatePersonForm } from "../utils/validation";
import PersonForm from "../components/PersonForm";

const initialValues = {
  full_name: "",
  email: ""
};

function HomePage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback("");

    const validationErrors = validatePersonForm(values);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    setLoading(true);

    try {
      await createPerson(values);
      setValues(initialValues);
      setFeedback("Person record has been created successfully.");
    } catch (error) {
      if (error.status === 400) {
        setErrors(error.data.details || ["Validation failed."]);
      } else if (error.status === 409) {
        setErrors(["This email already belongs to another person."]);
      } else {
        setErrors(["The server could not complete the request."]);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-grid">
      <PersonForm
        values={values}
        onChange={handleChange}
        onSubmit={handleSubmit}
        errors={errors}
        feedback={feedback}
        loading={loading}
      />

      <section className="panel accent-panel">
        <h2>Assignment Checklist</h2>
        <ul className="checklist">
          <li>Client-side validation for name and email</li>
          <li>POST request to the backend API</li>
          <li>Success and error feedback to the user</li>
          <li>PostgreSQL persistence through Express</li>
          <li>Docker-ready structure for frontend, backend and database</li>
        </ul>
      </section>
    </div>
  );
}

export default HomePage;
