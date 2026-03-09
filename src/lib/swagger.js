import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "carrental API",
      version: "1.0.0",
      description: "API documentation for vehicle booking system",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./app/api/**/*.js"], // adjust if using pages/api
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;