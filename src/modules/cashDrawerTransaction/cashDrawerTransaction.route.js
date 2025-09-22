// 🟣 routes/cashDrawerTransaction.route.js
import {
  createTransactionHandler,
  getAllTransactionsHandler,
  getTransactionByIdHandler,
  updateTransactionHandler,
  deleteTransactionHandler,
  refundCashDrawerTransactionHandler, // 🟣 New
  refundHandler,  
  getRefundsForCashierHandler 
} from "./cashDrawerTransaction.controller.js";
import {
  createCashDrawerTransactionSchema,
  cashDrawerTransactionResponseSchema,
  getCashDrawerTransactionParamsSchema,
  updateCashDrawerTransactionSchema,
  refundRequestSchema,
  refundResponseSchema,
  deleteResponseSchema
} from "./cashDrawerTransaction.schema.js";
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function cashDrawerTransactionRoutes(server) {
  // 🟣 REFUND endpoint
  server.post(
    "/refund",
    {
      schema: {
        body: createCashDrawerTransactionSchema,
        response: {
          201: cashDrawerTransactionResponseSchema,
        },
      },
    },
    refundCashDrawerTransactionHandler
  );

  // 🟢 Existing
  server.post(
    "/",
    {
      schema: {
        body: createCashDrawerTransactionSchema,
        response: {
          201: cashDrawerTransactionResponseSchema,
        },
      },
    },
    createTransactionHandler
  );

  server.get(
    "/",
    {
      schema: {
        response: {
          200: z.array(cashDrawerTransactionResponseSchema),
          },
      },
    },
    getAllTransactionsHandler
  );

  server.get(
    "/:id",
    {
      schema: {
        params: getCashDrawerTransactionParamsSchema,
        response: {
          200: cashDrawerTransactionResponseSchema,
        },
      },
    },
    getTransactionByIdHandler
  );

  server.put(
    "/:id",
    {
      schema: {
        params: getCashDrawerTransactionParamsSchema,
        body: updateCashDrawerTransactionSchema,
        response: {
          200: cashDrawerTransactionResponseSchema,
        },
      },
    },
    updateTransactionHandler
  );

  server.delete(
    "/:id",
    {
      schema: {
        params: getCashDrawerTransactionParamsSchema,
        response: {
          200: deleteResponseSchema,
        }        
      },
    },
    deleteTransactionHandler
  );

  server.post(
    "/refund-exchange",
    {
      preHandler: [server.authenticate],  // <-- add this line for auth check
      schema: {
        body: refundRequestSchema,
        response: {
          201: refundResponseSchema,
        },
      },
    },
    refundHandler
  );

  server.get(
    "/refunds/info",
    { preHandler: [server.authenticate] },  // make sure this route is protected
    getRefundsForCashierHandler
  );
}

