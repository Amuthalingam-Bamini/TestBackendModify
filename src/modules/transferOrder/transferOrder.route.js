import {
  createTransferOrderSchema,
  transferOrderResponseSchema,
  getAllTransferOrdersResponseSchema,
  getTransferOrderParamsSchema,
  updateTransferOrderSchema,
} from "./transferOrder.schema.js";
import { z } from "zod/v4";
import {
  createTransferOrderHandler,
  getAllTransferOrdersHandler,
  getTransferOrderHandler,
  updateTransferOrderHandler,
  deleteTransferOrderHandler,
  receivedTransferOrderHandler
} from "./transferOrder.controller.js";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function transferOrderRoutes(server) {
  // Create
  server.post(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        body: createTransferOrderSchema,
        response: {
          201: transferOrderResponseSchema,
        },
      },
    },
    createTransferOrderHandler
  );

  // Get all
  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: getAllTransferOrdersResponseSchema,
        },
      },
    },
    getAllTransferOrdersHandler
  );

  server.get(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getTransferOrderParamsSchema,
        response: {
          200: transferOrderResponseSchema,
        },
      },
    },
    getTransferOrderHandler
  );

  // Update
  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getTransferOrderParamsSchema,
        body: updateTransferOrderSchema,
        response: {
          200: transferOrderResponseSchema,
        },
      },
    },
    updateTransferOrderHandler
  );

  // Delete
  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getTransferOrderParamsSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    deleteTransferOrderHandler
  );

  server.put(
    "/received/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getTransferOrderParamsSchema,
        response: {
          200: transferOrderResponseSchema,
        },
      },
    },
    receivedTransferOrderHandler
  );
}
