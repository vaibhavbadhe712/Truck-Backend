import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

const healthRoutes = async (fastify: FastifyInstance) => {
    // Health check endpoint
    fastify.get(
        "/health",
        {
            schema: {
                description: "Health check endpoint",
                tags: ["Health"],
                response: {
                    200: {
                        type: "object",
                        properties: {
                            status: { type: "string" },
                            timestamp: { type: "string" },
                            uptime: { type: "number" },
                            database: { type: "string" },
                        },
                    },
                },
            },
        },
        async (request: FastifyRequest, reply: FastifyReply) => {
            return reply.status(200).send({
                status: "OK",
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
                database: "Connected",
            });
        }
    );

    // API info endpoint
    fastify.get(
        "/",
        {
            schema: {
                description: "API information",
                tags: ["Info"],
                response: {
                    200: {
                        type: "object",
                        properties: {
                            name: { type: "string" },
                            version: { type: "string" },
                            description: { type: "string" },
                        },
                    },
                },
            },
        },
        async (request: FastifyRequest, reply: FastifyReply) => {
            return reply.status(200).send({
                name: "Truck API",
                version: "1.0.0",
                description: "Truck Management API",
            });
        }
    );
};

export default healthRoutes;
