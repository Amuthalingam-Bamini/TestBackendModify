//import { FastifyInstance } from "fastify";
import {
  createChargeHandler,
  getAllChargesHandler,
  getChargeByIdHandler,
  updateChargeHandler,
  deleteChargeHandler,
} from "./charge.controller.js";
import {
  createChargeSchema,
  chargeResponseSchema,
  getAllChargesResponseSchema,
  chargeParamsSchema,
  updateChargeSchema,
  deleteChargeResponseSchema,
} from "./charge.schema.js";
import { z } from "zod/v4";

export async function chargeRoutes(server) {
  server.post("/", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      body: createChargeSchema,
      response: {
        201: chargeResponseSchema,
      },
    },
    handler: createChargeHandler,
  });

  server.get("/", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      response: {
        200: getAllChargesResponseSchema,
      },
    },
    handler: getAllChargesHandler,
  });

  server.get("/:id", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      params: chargeParamsSchema,
      response: {
        200: chargeResponseSchema,
      },
    },
    handler: getChargeByIdHandler,
  });

  server.put("/:id", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      params: chargeParamsSchema,
      body: updateChargeSchema,
      response: {
        200: chargeResponseSchema,
      },
    },
    handler: updateChargeHandler,
  });

  server.delete("/:id", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      params: chargeParamsSchema,
      response: {
        200: deleteChargeResponseSchema,
      },
    },
    handler: deleteChargeHandler,
  });
}
