const { getDb } = require("../DB/connection");

const getContactData = async (req, res) => {
    try {
        const db = getDb();

        if (req.query.id) {
            const id = parseInt(req.query.id);

            const result = await db
                .collection("contacts")
                .findOne({ _id: id});

            return res.json(result);
        }

        const result = await db
            .collection("contacts")
            .find()
            .toArray()

        res.json(result);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

module.exports = { getContactData };