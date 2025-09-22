import {
  createReceivePOSchema,
  receivePOWithGRNSchema,
  receivePOArrayResponseSchema,
  getReceivePOParamsSchema,
  receivePOResponseSchema,
  updateReceivePOSchema,
  receivedPOStockResponseSchema,
} from "./receivePurchaseOrder.schema.js";
import { z } from "zod/v4";
import {
  createReceivePOHandler,
  getAllReceivePOHandler,
  getReceivePOHandler,
  updateReceivePOHandler,
  deleteReceivePOHandler,
  receivedPurchaseOrderStockHandler,
} from "./receivePurchaseOrder.controller.js";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function receivePORoutes(server) {
  // ✅ Apply authentication for all routes in this module
  server.addHook("preHandler", server.authenticate);

  server.post(
    "/",
    {
      schema: {
        body: createReceivePOSchema,
        response: {
          201: receivePOWithGRNSchema,
        },
      },
    },
    createReceivePOHandler
  );

  server.get(
    "/",
    {
      schema: {
        response: {
          200: receivePOArrayResponseSchema,
        },
      },
    },
    getAllReceivePOHandler
  );

  server.get(
    "/:id",
    {
      schema: {
        params: getReceivePOParamsSchema,
        response: {
          200: receivePOResponseSchema,
        },
      },
    },
    getReceivePOHandler
  );

  server.put(
    "/:id",
    {
      schema: {
        params: getReceivePOParamsSchema,
        body: updateReceivePOSchema,
        response: {
          200: receivePOResponseSchema,
        },
      },
    },
    updateReceivePOHandler
  );

  server.delete(
    "/:id",
    {
      schema: {
        params: getReceivePOParamsSchema,
        response: {
          200: {
            type: "object",
            properties: { message: { type: "string" } },
          },
        },
      },
    },
    deleteReceivePOHandler
  );

  server.get(
    "/received-stock",
    {
      schema: {
        response: {
          200: receivedPOStockResponseSchema,
        },
      },
    },
    receivedPurchaseOrderStockHandler
  );
}
