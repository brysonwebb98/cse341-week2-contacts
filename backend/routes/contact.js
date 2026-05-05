const express = require("express");
const router = express.Router();

const contactController = require("../controllers/contact");

// GET REQUEST FOR DATA
router.get("/", contactController.getContactData);

// POST REQUEST TO ADD
router.post("/", contactController.createContact);

// PUT REQUEST TO UPDATE WITH :ID
router.put("/:id", contactController.updateContact);

// DELETING CONTACT BY ID
router.delete("/:id", contactController.deleteContact);

module.exports = router;