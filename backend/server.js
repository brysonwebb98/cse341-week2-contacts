require("dotenv").config();
const path = require("path");
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const { initDb } = require("./DB/connection.js");

const express = require("express");
const app = express();

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(express.static(path.join(__dirname, "../frontend")));
app.use(express.json());

const PORT = process.env.PORT || 8080;

const professionalRoutes = require("./routes/professional");
const contactRoutes = require("./routes/contact");


app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    next();
});

app.use("/professional", professionalRoutes);
app.use("/contacts", contactRoutes);

initDb((err, db) => {
    if (err) {
        console.error("DB connection failed:", err.message);
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

})

