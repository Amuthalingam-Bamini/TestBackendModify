import {
  createReceivePaymentSchema,
  receivePaymentResponseSchema,
  receivedPaymentGrnResponseSchema,
  receivedPaymentGrnSchema,
} from "./receivePurchaseOrderPayment.schema.js";
import {
  createReceivePaymentHandler,
  getAllReceivePaymentsHandler,
  getReceivePaymentHandler,
  updateReceivePaymentHandler,
  deleteReceivePaymentHandler,
  receivedPaymentGrnHandler
} from "./receivePurchaseOrderPayment.controller.js";
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function receivePaymentRoutes(server) {
  // Create receive payment
  server.post(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        body: createReceivePaymentSchema,
        response: {
          201: receivePaymentResponseSchema,
        },
      },
    },
    createReceivePaymentHandler
  );

  // Get all receive payments
  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: z.array(receivePaymentResponseSchema),
        },
      },
    },
    getAllReceivePaymentsHandler
  );

  // Get receive payment by ID
  server.get(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: z.object({
          id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
        }),
        response: {
          200: receivePaymentResponseSchema,
        },
      },
    },
    getReceivePaymentHandler
  );

  // Update receive payment by ID
  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: z.object({
          id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
        }),
        body: createReceivePaymentSchema.partial(),
        response: {
          200: receivePaymentResponseSchema,
        },
      },
    },
    updateReceivePaymentHandler
  );

  // Delete receive payment by ID
  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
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
    deleteReceivePaymentHandler
  );

  // Get receive payment by GRN ID
  server.get(
    "/grn/:grnId",
    {
      preHandler: [server.authenticate],
      schema: {
        params: receivedPaymentGrnSchema,
        response: {
          200: receivedPaymentGrnResponseSchema,
        },
      },
    },
    receivedPaymentGrnHandler
  );
  
}

