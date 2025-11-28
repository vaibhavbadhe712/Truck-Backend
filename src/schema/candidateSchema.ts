export const createCandidateSchema = {
  body: {
    type: "object",
    required: ["name", "email", "password", "mobileNo", "age"],
    properties: {
      name: { type: "string", minLength: 2 },

      email: { type: "string", format: "email" },

      password: { type: "string", minLength: 6 },

      mobileNo: {
        type: "string",
        pattern: "^[0-9]{10}$",
        description: "10‑digit mobile number",
      },

      age: {
        type: "integer",
        minimum: 18,
        maximum: 99,
        description: "Age in years (18‑99)",
      },
    },
  },
};

export const updateCandidateSchema = {
  body: {
    type: "object",
    properties: {
      name: { type: "string", minLength: 1 },
      email: { type: "string", format: "email" },
      password: { type: "string", minLength: 6 },

      mobileNo: {
        type: "string",
        pattern: "^[0-9]{10}$",
      },

      age: {
        type: "integer",
        minimum: 18,
        maximum: 99,
      },
    },
    additionalProperties: false,
  },
};

export const candidateIdParamSchema = {
  params: {
    type: "object",
    required: ["id"],
    properties: {
      id: { type: "string" },
    },
  },
};
