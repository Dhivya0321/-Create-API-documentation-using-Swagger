const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
const PORT = 3000;

app.use(express.json());

// Swagger Configuration
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Student API",
            version: "1.0.0",
            description: "API Documentation using Swagger"
        }
    },
    apis: ["./server.js"]
};

const swaggerSpec = swaggerJsdoc(options);

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     responses:
 *       200:
 *         description: Success
 */
app.get("/students", (req, res) => {
    res.json([
        { id: 1, name: "Janushiya" },
        { id: 2, name: "Kaviya" }
    ]);
});

// Swagger Route
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});