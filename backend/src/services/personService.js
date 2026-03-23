const pool = require("../config/db");

async function listPeople() {
  const query = `
    SELECT id, full_name, email, created_at
    FROM people
    ORDER BY created_at DESC, full_name ASC
  `;
  const result = await pool.query(query);
  return result.rows;
}

async function findPersonById(id) {
  const result = await pool.query(
    "SELECT id, full_name, email, created_at FROM people WHERE id = $1",
    [id]
  );
  return result.rows[0] || null;
}

async function findPersonByEmail(email) {
  const result = await pool.query("SELECT id FROM people WHERE email = $1", [email]);
  return result.rows[0] || null;
}

async function findEmailConflict(email, excludedId) {
  const result = await pool.query(
    "SELECT id FROM people WHERE email = $1 AND id <> $2",
    [email, excludedId]
  );
  return result.rows[0] || null;
}

async function createPerson(person) {
  const result = await pool.query(
    "INSERT INTO people (full_name, email) VALUES ($1, $2) RETURNING id, full_name, email, created_at",
    [person.full_name, person.email]
  );
  return result.rows[0];
}

async function updatePerson(id, person) {
  const result = await pool.query(
    "UPDATE people SET full_name = $1, email = $2 WHERE id = $3 RETURNING id, full_name, email, created_at",
    [person.full_name, person.email, id]
  );
  return result.rows[0] || null;
}

async function removePerson(id) {
  const result = await pool.query("DELETE FROM people WHERE id = $1 RETURNING id", [id]);
  return result.rowCount > 0;
}

module.exports = {
  listPeople,
  findPersonById,
  findPersonByEmail,
  findEmailConflict,
  createPerson,
  updatePerson,
  removePerson
};
