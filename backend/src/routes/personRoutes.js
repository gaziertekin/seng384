const express = require("express");
const {
  getPeople,
  getPerson,
  addPersonRecord,
  editPersonRecord,
  deletePersonRecord
} = require("../controllers/personController");

const router = express.Router();

router.get("/", getPeople);
router.get("/:id", getPerson);
router.post("/", addPersonRecord);
router.put("/:id", editPersonRecord);
router.delete("/:id", deletePersonRecord);

module.exports = router;
