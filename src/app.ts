import fastify from "fastify";
import pino from "pino";
import dotenv from "dotenv";
import cors from "@fastify/cors";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import { sequelize, checkDatabaseConnection } from "./plugins/sequelize";
import candidateRoutes from "./routes/candidateRoute";
import healthRoutes from "./routes/healthRoute";

dotenv.config();

const app = fastify({
  logger: pino({ level: "info" }),
});

// Register CORS
app.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
});

// Register Swagger
app.register(swagger, {
  swagger: {
    info: {
      title: "Truck API Documentation",
      description: "API documentation for Truck Management System",
      version: "1.0.0",
    },
    externalDocs: {
      url: "https://swagger.io",
      description: "Find more info here",
    },
    host: "localhost:3000",
    schemes: ["http"],
    consumes: ["application/json"],
    produces: ["application/json"],
    tags: [
      { name: "Health", description: "Health check endpoints" },
      { name: "Info", description: "API information endpoints" },
      { name: "Candidate", description: "Candidate management endpoints" },
    ],
  },
});

// Register Swagger UI
app.register(swaggerUI, {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "list",
    deepLinking: false,
  },
  staticCSP: true,
  transformStaticCSP: (header) => header,
});

// Register routes
app.register(healthRoutes, { prefix: "/api" });
app.register(candidateRoutes, { prefix: "/api" });

sequelize.sync();

let port = Number(process.env.PORT) || 3000;
const start = async () => {
  try {
    const dbStatus = await checkDatabaseConnection();
    if (!dbStatus.connected) {
      throw new Error(dbStatus.message);
    }

    await app.listen({ port: port, host: "0.0.0.0" }, (err) => {
      if (err) throw err;
    });

    app.log.info(`Server listening on port ${port}`);
    app.log.info(`Swagger documentation available at http://localhost:${port}/docs`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();