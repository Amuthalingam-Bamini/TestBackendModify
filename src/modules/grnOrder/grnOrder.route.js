import {
  createGRNSchema,
  grnResponseSchema,
  grnByPurchaseOrderResponseSchema,
} from "./grnOrder.schema.js";
import {
  createGRNOrderHandler,
  getAllGRNOrdersHandler,
  getGRNOrderHandler,
  updateGRNOrderHandler,
  deleteGRNOrderHandler,
  receiveGRNOrderHandler,
  getGRNOrdersByPurchaseOrderIdHandler
} from "./grnOrder.controller.js";
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function grnRoutes(server) {
  // Apply authentication to all routes in this module
  server.addHook("preHandler", server.authenticate);

  // Create GRN Order
  server.post(
    "/",
    {
      schema: {
        body: createGRNSchema,
        response: {
          201: grnResponseSchema,
        },
      },
    },
    createGRNOrderHandler
  );
  // Get all GRN Orders
  server.get(
    "/",
    {
      schema: {
        response: {
          200: z.array(grnResponseSchema),
        },
      },
    },
    getAllGRNOrdersHandler
  );
  // Get GRN Order by ID
  server.get(
    "/:id",
    {
      schema: {
        params: z.object({
          id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
        }),
        response: {
          200: grnResponseSchema,
        },
      },
    },
    getGRNOrderHandler
  );
  // Update GRN Order by ID
  server.put(
    "/:id",
    {
      schema: {
        params: z.object({
          id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
        }),
        body: createGRNSchema.partial(),
        response: {
          200: grnResponseSchema,
        },
      },
    },
    updateGRNOrderHandler
  );
  // Delete GRN Order by ID
  server.delete(
    "/:id",
    {
      schema: {
        params: z.object({
          id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
        }),
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    deleteGRNOrderHandler
  );
  // Receive GRN Order by ID
  server.put(
    "/receive/:id",
    {
      schema: {
        params: z.object({
          id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
        }),
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    receiveGRNOrderHandler
  );
  // Get GRN Orders by Purchase Order ID
  server.get(
    "/by-purchase-order/:purchaseOrderId",
    {
      schema: {
        params: z.object({
          purchaseOrderId: z.string().regex(/^\d+$/, { message: "Purchase Order ID must be a number" }),
        }),
        response: {
          200: grnByPurchaseOrderResponseSchema,
        },
      },
    },
    getGRNOrdersByPurchaseOrderIdHandler
  );
}
