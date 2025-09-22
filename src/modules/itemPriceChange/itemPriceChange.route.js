import {
  createItemPriceChangeSchema,
  itemPriceChangeResponseSchema,
  getItemPriceChangeParamsSchema,
  updateItemPriceChangeSchema,
  priceChangeSummarySchema,
  deleteResponseSchema
} from "./itemPriceChange.schema.js";
import { z } from "zod/v4";
import {
  createItemPriceChangeHandler,
  getAllItemPriceChangesHandler,
  getItemPriceChangeHandler,
  updateItemPriceChangeHandler,
  deleteItemPriceChangeHandler,
  getPriceChangeSummaryHandler 
} from "./itemPriceChange.controller.js";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function itemPriceChangeRoutes(server) {
  const preAuth = [server.authenticate, server.isAdmin]; // adjust guards as needed

  /* CREATE */
  server.post(
    "/",
    {
      //preHandler: preAuth,
      schema: {
        body: createItemPriceChangeSchema,
        response: {
          201: itemPriceChangeResponseSchema,
        },
      },
    },
    createItemPriceChangeHandler
  );

  /* READ ALL */
  server.get(
    "/",
    {
      preHandler: server.authenticate, // ✅ Added authentication middleware
      schema: {
        schema: {
          response: {
            200: z.array(itemPriceChangeResponseSchema)
          }
        }        
      },
    },
    getAllItemPriceChangesHandler
  );
  
  /* READ ONE */
  server.get(
    "/:id",
    {
      //preHandler: preAuth,
      schema: {
        params: getItemPriceChangeParamsSchema,
        response: {
          200: itemPriceChangeResponseSchema,
        },
      },
    },
    getItemPriceChangeHandler
  );

  /* UPDATE */
  server.put(
    "/:id",
    {
      //preHandler: preAuth,
      schema: {
        params: getItemPriceChangeParamsSchema,
        body: updateItemPriceChangeSchema,
        response: {
          200: itemPriceChangeResponseSchema,
        },
      },
    },
    updateItemPriceChangeHandler
  );

  /* DELETE */
  server.delete(
    "/:id",
    {
      //preHandler: preAuth,
      schema: {
        response: {
          200: deleteResponseSchema
        }  
      },
    },
    deleteItemPriceChangeHandler
  );

  server.get(
    "/summary",
    { preHandler: [server.authenticate] },
    getPriceChangeSummaryHandler
  );
}
