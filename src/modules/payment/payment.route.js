import {
    createPaymentHandler,
    getAllPaymentsHandler,
    getPaymentByIdHandler,
    updatePaymentByIdHandler,
    deletePaymentByIdHandler,
    getPaymentCashierInfoHandlerByUserId 
  } from "./payment.controller.js";
  
  import {
    createPaymentSchema,
    updatePaymentSchema,
    getPaymentParamsSchema,
    paymentResponseSchema,
    getAllPaymentsResponseSchema,
    deletePaymentResponseSchema,
  } from "./payment.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function paymentRoutes(server) {
    // Create a new payment
    server.post(
      "/",
      {
        schema: {
          body: createPaymentSchema,
          response: {
            201: paymentResponseSchema,
          },
        },
      },
      createPaymentHandler
    );
  
    // Get all payments
    server.get(
      "/",
      {
        schema: {
          response: {
            200: z.array(paymentResponseSchema)
          }    
        },
      },
      getAllPaymentsHandler
    );
  
    // Get a single payment by ID
    server.get(
      "/:id",
      {
        schema: {
          params: getPaymentParamsSchema,
          response: {
            200: paymentResponseSchema,
          },
        },
      },
      getPaymentByIdHandler
    );
  
    // Update a payment by ID
    server.put(
      "/:id",
      {
        schema: {
          params: getPaymentParamsSchema,
          body: updatePaymentSchema,
          response: {
            200: paymentResponseSchema,
          },
        },
      },
      updatePaymentByIdHandler
    );
  
    // Delete a payment by ID
    server.delete(
      "/:id",
      {
        schema: {
          params: getPaymentParamsSchema,
          response: {
            200: deletePaymentResponseSchema
          }    
        },
      },
      deletePaymentByIdHandler
    );

    server.get("/cashier-info/:id", {
      preHandler: [server.authenticate], // Require login
      handler: getPaymentCashierInfoHandlerByUserId,
    });
  }
  
  