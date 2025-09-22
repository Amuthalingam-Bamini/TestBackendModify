import {
  createCashDrawerHandler,
  getAllCashDrawerInfoHandler,
  getCashDrawerByIdHandler,
  closeCashDrawerHandler,
  deleteCashDrawerHandler,
  getCashDrawerShiftsHandler ,
  getCashDrawerShiftByIdHandler,
  updateCashDrawerByIdHandler,
  accessCashDrawerHandler 
} from "./cashDrawer.controller.js";
import {
  createCashDrawerSchema,
  cashDrawerResponseSchema,
  allCashDrawerSummarySchema,
  getCashDrawerParamsSchema,
  closeCashDrawerSchema,
  cashDrawerShiftsSchema,
  updateCashDrawerSchema,
  accessCashDrawerSchema,
  accessCashDrawerResponseSchema,
} from "./cashDrawer.schema.js";
import { z } from "zod/v4";
import { getCashDrawerShiftById } from "./cashDrawer.service.js";

/**
 * @param {import('fastify').FastifyInstance} server
 */
async function cashDrawerRoutes(server) {
  server.post("/", {
    schema: {
      body: createCashDrawerSchema,
      response: {
        201: cashDrawerResponseSchema,
      },
    },
    handler: createCashDrawerHandler,
  });

  // Get all cash drawers
  const getAllCashDrawerOpts = {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      response: {
        200: allCashDrawerSummarySchema,
      },
    },
    handler: getAllCashDrawerInfoHandler,
  };

  server.get("/", getAllCashDrawerOpts);

  server.get("/:id", {
    schema: {
      params: getCashDrawerParamsSchema,
      response: {
        200: cashDrawerResponseSchema,
      },
    },
    handler: getCashDrawerByIdHandler,
  });

  server.put("/close", {
    preHandler: [server.authenticate], // 🔴 Authenticate user
    schema: {
      body: closeCashDrawerSchema,
      response: {
        200: cashDrawerResponseSchema,
      },
    },
    handler: closeCashDrawerHandler,
  });
  

  server.delete("/:id", {
    schema: {
      params: getCashDrawerParamsSchema,
      response: {
        200: z.object({
          message: z.string(),
        }),
      },
    },
    handler: deleteCashDrawerHandler,
  });

  server.get("/shifts", {
  schema: {
    response: {
      200: cashDrawerShiftsSchema,
    },
  },
  handler: getCashDrawerShiftsHandler,
});

server.get(
  "/shifts/:id",
  {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      params: getCashDrawerParamsSchema,
      response: {
        200: cashDrawerShiftsSchema,
      },
    },
  },
  getCashDrawerShiftByIdHandler
);

server.put("/update/:id", {
  schema: {
    params: getCashDrawerParamsSchema,
    body: updateCashDrawerSchema,
    response: {
      200: cashDrawerResponseSchema,
    },
  },
  handler: updateCashDrawerByIdHandler,
});

server.post("/access", {
  preHandler: [server.authenticate], // only authenticated users
  schema: {
    body: accessCashDrawerSchema,
    response: {
      200: accessCashDrawerResponseSchema,
    },
  },
  handler: accessCashDrawerHandler,
});
}

export default cashDrawerRoutes;
