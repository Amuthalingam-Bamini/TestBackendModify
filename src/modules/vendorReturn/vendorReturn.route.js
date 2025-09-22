import {
  createVendorReturnHandler,
  getAllVendorReturnsHandler,
  getVendorReturnByIdHandler,
  updateVendorReturnHandler,
  deleteVendorReturnHandler,
  getAllVendorReturnInfoHandler,
  returnedVendorOrderHandler,
} from "./vendorReturn.controller.js";

import {
  createVendorReturnSchema,
  updateVendorReturnSchema,
  getVendorReturnParamsSchema,
  vendorReturnResponseSchema,
  deleteVendorReturnResponseSchema,
} from "./vendorReturn.schema.js";
import { z } from "zod/v4";

export async function vendorReturnRoutes(server) {
  // Authentication handled by server.authenticate middleware

  // Create vendor return
  server.post(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        body: createVendorReturnSchema,
        response: {
          201: vendorReturnResponseSchema,
        },
      },
    },
    createVendorReturnHandler
  );
  // Get all vendor returns
  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: z.array(vendorReturnResponseSchema),
        },
      },
    },
    getAllVendorReturnsHandler
  );
  // Get vendor return by ID
  server.get(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getVendorReturnParamsSchema,
        response: {
          200: vendorReturnResponseSchema,
        },
      },
    },
    getVendorReturnByIdHandler
  );
  // Update vendor return by ID
  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getVendorReturnParamsSchema,
        body: updateVendorReturnSchema,
        response: {
          200: vendorReturnResponseSchema,
        },
      },
    },
    updateVendorReturnHandler
  );
  // Delete vendor return by ID
  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getVendorReturnParamsSchema,
        response: {
          200: deleteVendorReturnResponseSchema,
        },
      },
    },
    deleteVendorReturnHandler
  );

  // Get vendor return info
  server.get(
    "/info",
    {
      preHandler: [server.authenticate],
    },
    getAllVendorReturnInfoHandler
  );
  // Return vendor order
  server.put(
    "/:id/return",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getVendorReturnParamsSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    returnedVendorOrderHandler
  );
}
