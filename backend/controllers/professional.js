const { getDb } = require("../DB/connection");

const getProfessionalData = async (req, res) => {
    try {
        const db = getDb();

        const result = await db
            .collection("ProfessionalInfo")
            .findOne();
        
        res.json(result);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

module.exports = { getProfessionalData };