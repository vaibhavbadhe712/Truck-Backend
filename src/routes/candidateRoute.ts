import fastify, { FastifyInstance } from "fastify";
import {
  createCandidateController,
  getCandidateByIdController,
  getAllCandidateController,
  updateCandidateController,
  deleteCandidateController,
} from "../controllers/candidateController";

import {
  createCandidateSchema,
  updateCandidateSchema,
  candidateIdParamSchema,
} from "../schema/candidateSchema";

const candidateRoutes = async (fastify: FastifyInstance) => {
  fastify.post(
    "/candidate",
    {
      schema: {
        ...createCandidateSchema,
        tags: ["Candidate"],
        description: "Create a new candidate",
      }
    },
    createCandidateController
  );

  fastify.get(
    "/candidate/:id",
    {
      schema: {
        ...candidateIdParamSchema,
        tags: ["Candidate"],
        description: "Get candidate by ID",
      }
    },
    getCandidateByIdController
  );

  fastify.get(
    "/candidates",
    {
      schema: {
        tags: ["Candidate"],
        description: "Get all candidates",
      }
    },
    getAllCandidateController
  );

  fastify.put(
    "/candidate/:id",
    {
      schema: {
        ...candidateIdParamSchema,
        ...updateCandidateSchema,
        tags: ["Candidate"],
        description: "Update candidate by ID",
      },
    },
    updateCandidateController
  );

  fastify.delete(
    "/candidate/:id",
    {
      schema: {
        ...candidateIdParamSchema,
        tags: ["Candidate"],
        description: "Delete candidate by ID",
      }
    },
    deleteCandidateController
  );
};

export default candidateRoutes;
