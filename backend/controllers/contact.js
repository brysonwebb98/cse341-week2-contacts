const { ObjectId } = require("mongodb");
const { getDb } = require("../DB/connection");

// GET REQUEST
const getContactData = async (req, res) => {
    try {
        const db = getDb();

        const result = await db
            .collection("contacts")
            .find()
            .toArray();

        return res.json(result);
    
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

const getContactById = async (req, res) => {
    try {
        const db = getDb();

        const id = req.params.id;

        const result = await db
            .collection("contacts")
            .findOne({_id: new ObjectId(id)});

        res.json(result);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}



// CREATING THE CONTACT
const createContact = async (req, res) => {
    try {
        const db = getDb();

        // NEW CONTACT DATA
        const contact = req.body;

        // ADDING TO THE DB
        const result = await db 
            .collection("contacts")
            .insertOne(contact);

        res.status(201).json({
            id: result.insertedId
        })

    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

// PUT REQUEST
const updateContact = async(req, res) => {
    try {
        const db = getDb();
        const id = req.params.id;

        // UPDATING CONTACT
        const result = await db
            .collection("contacts")
            .updateOne({_id: new ObjectId(id)}, {$set: req.body});

            res.status(204).send()

    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

// DELETE REQUEST
const deleteContact = async(req, res) => {
    try {
        const db = getDb();

        const id = req.params.id;

        // DELETING CONTACT
        const result = await db
            .collection("contacts")
            .deleteOne({_id: new ObjectId(id)});

            res.status(200).send()
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

module.exports = { getContactData, getContactById, createContact, updateContact, deleteContact };