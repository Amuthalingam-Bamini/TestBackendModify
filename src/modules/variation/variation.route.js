import {
  createVariationSchema,
  createVariationResponseSchema,
  getVariationParamsSchema,
  updateVariationSchema,
  getVariationsByItemIdParamsSchema,
} from "./variation.schema.js";
import {
  createVariationHandler,
  getAllVariationsHandler,
  getVariationHandler,
  updateVariationHandler,
  deleteVariationHandler,
  getVariationsByItemIdHandler,
  getAllVariationsWithDetailsHandler
} from "./variation.controller.js";
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function variationRoutes(server) {
  // Create Variation
  server.post(
    "/",
    {
      preHandler: [server.authenticate, server.isAdmin],
      schema: {
        body: createVariationSchema,
        response: {
          201: createVariationResponseSchema,
        },
      },
    },
    createVariationHandler
  );

  // Get all Variations
  server.get(
    "/",
    {
      preHandler: [server.authenticate, server.isAdmin],
      schema: {
        response: {
          200: z.array(createVariationResponseSchema),
        },
      },
    },
    getAllVariationsHandler
  );

  // Get Variation by ID
  server.get(
    "/:id",
    {
      schema: {
        params: getVariationParamsSchema,
        response: {
          200: createVariationResponseSchema,
        },
      },
    },
    getVariationHandler
  );

  // Update Variation by ID
  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getVariationParamsSchema,
        body: updateVariationSchema,
        response: {
          200: createVariationResponseSchema,
        },
      },
    },
    updateVariationHandler
  );

  // Delete Variation by ID
  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getVariationParamsSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    deleteVariationHandler
  );

  server.get(
    "/item/:itemId",
    {
      schema: {
        params: getVariationsByItemIdParamsSchema,
        response: {
          200: z.array(createVariationResponseSchema),
        },
      },
    },
    getVariationsByItemIdHandler
  );

  const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
    message: "Invalid ISO date string",
  });
  
const variationResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  sku: z.string(),
  type: z.string(),
  barcode: z.string(),
  measurementUnit: z.string(),
  unitBuyingPrice: z.number(),
  unitSellingPrice: z.number(),
  mrp: z.number(),
  inStock: z.number(),
  expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
  item: z.object({
    id: z.number(),
    name: z.string(),
  }),
  discount: z
    .object({
      id: z.number(),
      name: z.string(),
      percentage: z.number(),
      description: z.string(),
    })
    .nullable(),
});

server.get("/with-details", {
  preHandler: [server.authenticate],
  schema: {
    response: {
      200: z.array(variationResponseSchema),
    },
  },
}, getAllVariationsWithDetailsHandler);
  

}

