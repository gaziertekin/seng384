function PersonForm({ values, onChange, onSubmit, errors, feedback, loading }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Add New Person</h2>
          <p>Register a person with a full name and a unique email address.</p>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="message error">
          <ul>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {feedback && <div className="message success">{feedback}</div>}

      <form className="stack" onSubmit={onSubmit}>
        <label>
          Full Name
          <input
            type="text"
            name="full_name"
            value={values.full_name}
            onChange={onChange}
            placeholder="Enter full name"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={onChange}
            placeholder="Enter email address"
          />
        </label>

        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Person"}
        </button>
      </form>
    </section>
  );
}

export default PersonForm;
