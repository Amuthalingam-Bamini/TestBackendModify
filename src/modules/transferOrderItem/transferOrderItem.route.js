import {
    createTransferOrderItemHandler,
    getAllTransferOrderItemsHandler,
    getTransferOrderItemByIdHandler,
    updateTransferOrderItemHandler,
    deleteTransferOrderItemHandler,
  } from "./transferOrderItem.controller.js";
  
  import {
    createTransferOrderItemSchema,
    transferOrderItemSchema,
    getAllTransferOrderItemsResponseSchema,
    getTransferOrderItemParamsSchema,
    updateTransferOrderItemSchema,
    deleteResponseSchema
  } from "./transferOrderItem.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function transferOrderItemRoutes(server) {
    server.post(
      "/",
      {
        schema: {
        body: createTransferOrderItemSchema,
        response: {
          201: transferOrderItemSchema,
        },
        },
      },
      createTransferOrderItemHandler,
    );
  
    server.get(
      "/",
      {
        schema: {
          response: {
          200: getAllTransferOrderItemsResponseSchema,
        },
        },
      },
      getAllTransferOrderItemsHandler,
    );
  
    server.get(
      "/:id",
      {
        schema: {
        params: getTransferOrderItemParamsSchema,
        response: {
          200: transferOrderItemSchema,
        },
        },
      },
      getTransferOrderItemByIdHandler,
    );
  
    server.put(
      "/:id",
      {
        schema: {
        params: getTransferOrderItemParamsSchema,
        body: updateTransferOrderItemSchema,
        response: {
          200: transferOrderItemSchema,
        },
        },
      },
      updateTransferOrderItemHandler,
    );
  
    server.delete(
      "/:id",
      {
        schema: {
          params: getTransferOrderItemParamsSchema,
          response: {
            200: deleteResponseSchema
          },
        },
      },
      deleteTransferOrderItemHandler,
    );
  }
  