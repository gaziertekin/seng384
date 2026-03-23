function PersonTable({ people, onEdit, onDelete }) {
  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id}>
              <td>{person.full_name}</td>
              <td>{person.email}</td>
              <td>{new Date(person.created_at).toLocaleString()}</td>
              <td>
                <div className="row-actions">
                  <button className="secondary-btn" type="button" onClick={() => onEdit(person)}>
                    Edit
                  </button>
                  <button className="danger-btn" type="button" onClick={() => onDelete(person)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PersonTable;
