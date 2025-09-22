import {
  createEmployeeSchema,
  employeeResponseSchema,
  getAllEmployeesResponseSchema,
  getEmployeeParamsSchema,
  updateEmployeeSchema,
  updateStoreManagerSchema,
  updateCashierProfileSchema,
  getStoreManagerProfileResponseSchema,
} from "./employee.schema.js";
import { z } from "zod/v4";
import {
  createEmployeeHandler,
  getAllEmployeesHandler,
  getEmployeeHandler,
  updateEmployeeHandler,
  deleteEmployeeHandler,
  updateStoreManagerProfileHandler,
  updateCashierProfileHandler,
  getCashierProfileHandler,
  getStoreManagerProfileHandler
} from "./employee.controller.js";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function employeeRoutes(server) {
  server.post(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        body: createEmployeeSchema,
        response: {
          201: employeeResponseSchema,
        },
      },
    },
    createEmployeeHandler,
  );

  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: getAllEmployeesResponseSchema,
        },
      },
    },
    getAllEmployeesHandler,
  );

  server.get(
    "/:id",
    {
      schema: {
        params: getEmployeeParamsSchema,
        response: {
          200: employeeResponseSchema,
        },
      },
    },
    getEmployeeHandler,
  );

  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getEmployeeParamsSchema,
        body: updateEmployeeSchema,
        response: {
          200: employeeResponseSchema,
        },
      },
    },
    updateEmployeeHandler,
  );

  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getEmployeeParamsSchema,
        response: {
          200: { type: "object", properties: { message: { type: "string" } } },
        },
      },
    },
    deleteEmployeeHandler,
  );
  server.put("/store-manager/profile", {
    preHandler: [server.authenticate], // JWT or session-based middleware
    handler: updateStoreManagerProfileHandler,
  });

  server.put("/cashier/profile", {
    preHandler: [server.authenticate], // JWT middleware
    handler: updateCashierProfileHandler,
  });

  server.get("/cashier/profileInfo", {
    preHandler: [server.authenticate],
    handler: getCashierProfileHandler,
  });

  server.get("/store-manager/profileInfo", {
    preHandler: [server.authenticate], // JWT or session auth
    schema: {
      response: {
        200: getStoreManagerProfileResponseSchema,
      },
    },
    handler: getStoreManagerProfileHandler,
  });
}

