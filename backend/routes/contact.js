const express = require("express");
const router = express.Router();

const contactController = require("../controllers/contact");

// GET REQUEST FOR ALL DATA
router.get("/", contactController.getContactData);

// GET REQUEST FOR SPECIFIC DATA
router.get("/:id", contactController.getContactById);

// POST REQUEST TO ADD
router.post("/", (req, res) => {
    /* #swagger.parameters['body'] = {
        in: 'body',
        schema: {
            firstName: 'Bryson',
            lastName: 'Webb',
            email: 'bwebb@utahfirst.com',
            favoriteColor: 'purple',
            birthday: '1998-04-08'
        }
    }*/
    contactController.createContact(req, res);
});

// PUT REQUEST TO UPDATE WITH :ID
router.put("/:id", (req, res) => {
    /* #swagger.parameters['body'] = {
        in: 'body',
        schema: {
            firstName: 'Bryson',
            lastName: 'Webb',
            email: 'bwebb@utahfirst.com',
            favoriteColor: 'purple',
            birthday: '1998-04-08'
        }
    }
    */
    contactController.updateContact(req, res);
});

// DELETING CONTACT BY ID
router.delete("/:id", (req, res) => {
    contactController.deleteContact(req, res);
});

module.exports = router;