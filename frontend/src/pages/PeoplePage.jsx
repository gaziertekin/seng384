import { useEffect, useMemo, useState } from "react";
import { deletePerson, getPeople, updatePerson } from "../api/personApi";
import { validatePersonForm } from "../utils/validation";
import PersonTable from "../components/PersonTable";
import EditPersonModal from "../components/EditPersonModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

const emptyEditState = {
  id: "",
  full_name: "",
  email: ""
};

function PeoplePage() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [editState, setEditState] = useState(emptyEditState);
  const [editErrors, setEditErrors] = useState([]);
  const [editLoading, setEditLoading] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  async function loadPeople() {
    setLoading(true);
    setPageError("");
    try {
      const data = await getPeople();
      setPeople(data);
    } catch (error) {
      setPageError("People list could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPeople();
  }, []);

  const filteredPeople = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return people;

    return people.filter((person) =>
      person.full_name.toLowerCase().includes(query) ||
      person.email.toLowerCase().includes(query)
    );
  }, [people, searchTerm]);

  function openEdit(person) {
    setEditErrors([]);
    setEditState({
      id: person.id,
      full_name: person.full_name,
      email: person.email
    });
  }

  function closeEdit() {
    setEditErrors([]);
    setEditState(emptyEditState);
  }

  function handleEditChange(event) {
    const { name, value } = event.target;
    setEditState((current) => ({ ...current, [name]: value }));
  }

  async function saveEdit() {
    const validationErrors = validatePersonForm(editState);
    if (validationErrors.length > 0) {
      setEditErrors(validationErrors);
      return;
    }

    setEditLoading(true);
    setEditErrors([]);

    try {
      const updatedPerson = await updatePerson(editState.id, {
        full_name: editState.full_name,
        email: editState.email
      });

      setPeople((current) =>
        current.map((person) => (person.id === updatedPerson.id ? updatedPerson : person))
      );
      closeEdit();
    } catch (error) {
      if (error.status === 400) {
        setEditErrors(error.data.details || ["Validation failed."]);
      } else if (error.status === 409) {
        setEditErrors(["This email address is already in use."]);
      } else if (error.status === 404) {
        setEditErrors(["The selected record no longer exists."]);
      } else {
        setEditErrors(["Update request failed."]);
      }
    } finally {
      setEditLoading(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;

    setDeleteLoading(true);
    try {
      await deletePerson(deleteTarget.id);
      setPeople((current) => current.filter((person) => person.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (error) {
      setPageError("Delete request failed.");
    } finally {
      setDeleteLoading(false);
    }
  }

  return (
    <section className="panel wide-panel">
      <div className="panel-header split-header">
        <div>
          <h2>Registered People</h2>
          <p>View, search, edit or delete existing records.</p>
        </div>
        <div className="stat-card">
          <span>Total Records</span>
          <strong>{people.length}</strong>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      {pageError && <div className="message error">{pageError}</div>}
      {loading && <p>Loading records...</p>}
      {!loading && filteredPeople.length === 0 && <p>No records found.</p>}
      {!loading && filteredPeople.length > 0 && (
        <PersonTable
          people={filteredPeople}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
        />
      )}

      <EditPersonModal
        isOpen={Boolean(editState.id)}
        values={editState}
        onChange={handleEditChange}
        onClose={closeEdit}
        onSave={saveEdit}
        errors={editErrors}
        loading={editLoading}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        selectedPerson={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={deleteLoading}
      />
    </section>
  );
}

export default PeoplePage;
