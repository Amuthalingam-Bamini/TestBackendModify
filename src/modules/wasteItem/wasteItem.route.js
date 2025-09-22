import {
    createWasteItemHandler,
    getAllWasteItemsHandler,
    getWasteItemByIdHandler,
    updateWasteItemHandler,
    deleteWasteItemHandler,
  } from "./wasteItem.controller.js";
  
  import {
    createWasteItemSchema,
    wasteItemResponseSchema,
    getWasteItemParamsSchema,
    updateWasteItemSchema,
    deleteWasteItemResponseSchema,
  } from "./wasteItem.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} fastify
   */
  export async function wasteItemRoutes(server) {
    // Create waste item
    server.post(
      "/",
      {
        schema: {
          body: createWasteItemSchema,
          response: {
            201: wasteItemResponseSchema,
          },
        },
      },
      createWasteItemHandler
    );
  
    // Get all waste items
    server.get(
      "/",
      {
        schema: {
          response: {
            200: z.array(wasteItemResponseSchema),
          },
        },
      },
      getAllWasteItemsHandler
    );
  
    // Get waste item by ID
    server.get(
      "/:id",
      {
        schema: {
          params: getWasteItemParamsSchema,
          response: {
            200: wasteItemResponseSchema,
          },
        },
      },
      getWasteItemByIdHandler
    );
  
    // Update waste item by ID
    server.put(
      "/:id",
      {
        schema: {
          params: getWasteItemParamsSchema,
          body: updateWasteItemSchema,
          response: {
            200: wasteItemResponseSchema,
          },
        },
      },
      updateWasteItemHandler
    );
  
    // Delete waste item by ID
    server.delete(
      "/:id",
      {
        schema: {
          params: getWasteItemParamsSchema,
          response: {
            200: deleteWasteItemResponseSchema,
          },
        },
      },
      deleteWasteItemHandler
    );
  }
  