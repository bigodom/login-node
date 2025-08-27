import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { type Express } from "express";

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Login",
      version: "1.0.0",
      description: "Documentação da API de autenticação com JWT",
    },
    servers: [
      {
        url: "http://localhost:3000", // URL base da API
      },
    ],
  },
  apis: ["./src/routes/*.ts"], // Aqui você aponta para onde estão suas rotas
};

const swaggerSpec = swaggerJSDoc(options);

export function setupSwagger(app: Express): void {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}
