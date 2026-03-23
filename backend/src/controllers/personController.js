const personService = require("../services/personService");
const { validatePersonPayload } = require("../utils/validators");

async function getPeople(_req, res, next) {
  try {
    const people = await personService.listPeople();
    res.status(200).json(people);
  } catch (error) {
    next(error);
  }
}

async function getPerson(req, res, next) {
  try {
    const person = await personService.findPersonById(req.params.id);

    if (!person) {
      return res.status(404).json({ error: "PERSON_NOT_FOUND" });
    }

    res.status(200).json(person);
  } catch (error) {
    next(error);
  }
}

async function addPersonRecord(req, res, next) {
  try {
    const { issues, normalizedData } = validatePersonPayload(req.body);

    if (issues.length > 0) {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        details: issues
      });
    }

    const duplicate = await personService.findPersonByEmail(normalizedData.email);
    if (duplicate) {
      return res.status(409).json({ error: "EMAIL_ALREADY_EXISTS" });
    }

    const createdPerson = await personService.createPerson(normalizedData);
    res.status(201).json(createdPerson);
  } catch (error) {
    next(error);
  }
}

async function editPersonRecord(req, res, next) {
  try {
    const { issues, normalizedData } = validatePersonPayload(req.body);

    if (issues.length > 0) {
      return res.status(400).json({
        error: "VALIDATION_ERROR",
        details: issues
      });
    }

    const existingPerson = await personService.findPersonById(req.params.id);
    if (!existingPerson) {
      return res.status(404).json({ error: "PERSON_NOT_FOUND" });
    }

    const conflict = await personService.findEmailConflict(normalizedData.email, req.params.id);
    if (conflict) {
      return res.status(409).json({ error: "EMAIL_ALREADY_EXISTS" });
    }

    const updatedPerson = await personService.updatePerson(req.params.id, normalizedData);
    res.status(200).json(updatedPerson);
  } catch (error) {
    next(error);
  }
}

async function deletePersonRecord(req, res, next) {
  try {
    const deleted = await personService.removePerson(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: "PERSON_NOT_FOUND" });
    }

    res.status(200).json({ message: "Person removed successfully." });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getPeople,
  getPerson,
  addPersonRecord,
  editPersonRecord,
  deletePersonRecord
};
