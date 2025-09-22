import {
  createCustomerSchema,
  createCustomerResponseSchema,
  getAllCustomersResponseSchema,
  getCustomerParamsSchema,
  updateCustomerSchema,
  deleteCustomerResponseSchema,
} from "./customer.schema.js";
import {
  createCustomerHandler,
  getAllCustomersHandler,
  getCustomerHandler,
  updateCustomerHandler,
  deleteCustomerHandler,
} from "./customer.controller.js";
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function customerRoutes(server) {
  // Create customer
  server.post(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        body: createCustomerSchema,
        response: {
          201: createCustomerResponseSchema,
        },
      },
    },
    createCustomerHandler
  );

  // Get all customers
  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: getAllCustomersResponseSchema,
        },
      },
    },
    getAllCustomersHandler
  );

  // Get customer by ID
  server.get(
    "/:id",
    {
      schema: {
        params: getCustomerParamsSchema,
        response: {
          200: createCustomerResponseSchema,
        },
      },
    },
    getCustomerHandler
  );

  // Update customer by ID
  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getCustomerParamsSchema,
        body: updateCustomerSchema,
        response: {
          200: createCustomerResponseSchema,
        },
      },
    },
    updateCustomerHandler
  );

  // Delete customer by ID
  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getCustomerParamsSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    deleteCustomerHandler
  );
}

