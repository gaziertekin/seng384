function ConfirmDeleteModal({ isOpen, selectedPerson, onCancel, onConfirm, loading }) {
  if (!isOpen || !selectedPerson) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card small">
        <h3>Delete Person</h3>
        <p>
          Are you sure you want to delete <strong>{selectedPerson.full_name}</strong>?
        </p>
        <div className="modal-actions">
          <button className="secondary-btn" type="button" onClick={onCancel}>
            Keep Record
          </button>
          <button className="danger-btn" type="button" onClick={onConfirm} disabled={loading}>
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;
