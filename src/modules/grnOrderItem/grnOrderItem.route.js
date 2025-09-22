import {
    createGRNOrderItemHandler,
    getAllGRNOrderItemsHandler,
    getGRNOrderItemByIdHandler,
    updateGRNOrderItemHandler,
    deleteGRNOrderItemHandler,
  } from "./grnOrderItem.controller.js";
  
  import {
    createGRNOrderItemSchema,
    grnOrderItemSchema,
    getAllGRNOrderItemsResponseSchema,
    getGRNOrderItemParamsSchema,
    updateGRNOrderItemSchema,
  } from "./grnOrderItem.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} instance
   */
  export async function grnOrderItemRoutes(server) {
    /* CREATE */
    // Create GRN Order Item
    server.post(
      "/",
      {
        schema: {
          body: createGRNOrderItemSchema,
          response: {
            201: grnOrderItemSchema,
          },
        },
      },
      createGRNOrderItemHandler
    );
  
    /* READ ALL */
    // Get all GRN Order Items
    server.get(
      "/",
      {
        schema: {
          response: {
            200: getAllGRNOrderItemsResponseSchema,
          },
        },
      },
      getAllGRNOrderItemsHandler
    );
  
    /* READ ONE */
    // Get GRN Order Item by ID
    server.get(
      "/:id",
      {
        schema: {
          params: getGRNOrderItemParamsSchema,
          response: {
            200: grnOrderItemSchema,
          },
        },
      },
      getGRNOrderItemByIdHandler
    );
  
    /* UPDATE */
    // Update GRN Order Item by ID
    server.put(
      "/:id",
      {
        schema: {
          params: getGRNOrderItemParamsSchema,
          body: updateGRNOrderItemSchema,
          response: {
            200: grnOrderItemSchema,
          },
        },
      },
      updateGRNOrderItemHandler
    );
  
    /* DELETE */
    // Delete GRN Order Item by ID
    server.delete(
      "/:id",
      {
        schema: {
          params: getGRNOrderItemParamsSchema,
          response: {
            200: z.object({
              message: z.string(),
            }),
          },
        },
      },
      deleteGRNOrderItemHandler
    );
  }
  
  