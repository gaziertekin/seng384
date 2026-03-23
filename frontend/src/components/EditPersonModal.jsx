function EditPersonModal({ isOpen, values, onChange, onClose, onSave, errors, loading }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h3>Edit Person</h3>
        <p>Update the selected record and save the changes.</p>

        {errors.length > 0 && (
          <div className="message error">
            <ul>
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="stack">
          <label>
            Full Name
            <input type="text" name="full_name" value={values.full_name} onChange={onChange} />
          </label>

          <label>
            Email
            <input type="email" name="email" value={values.email} onChange={onChange} />
          </label>
        </div>

        <div className="modal-actions">
          <button className="secondary-btn" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-btn" type="button" onClick={onSave} disabled={loading}>
            {loading ? "Updating..." : "Update Record"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditPersonModal;
