const express = require("express");
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const app = express();
// middleware
app.use(express.json());

// api
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My First Swagger API Documentation",
      version: "1.0.0",
      description:
        "This is a simple API application made with Express and documented with Swagger",
    },
    server: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const space = swaggerJSDoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(space));

// server setup
app.listen(5000, ()=> {
  console.log("Server is running!");
});
