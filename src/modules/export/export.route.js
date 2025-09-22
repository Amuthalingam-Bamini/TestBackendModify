import {
    createExportHandler,
    getAllExportsHandler,
    getExportHandler,
    updateExportHandler,
    deleteExportHandler,
  } from "./export.controller.js";
  import {
    exportSchema,
    exportResponseSchema,
    getAllExportsResponseSchema,
    updateExportSchema,
    getExportParamsSchema,
  } from "./export.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function exportRoutes(server) {
    // Create export
    server.post(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          body: exportSchema,
          response: {
            201: exportResponseSchema,
          },
        },
      },
      createExportHandler
    );
  
    // Get all exports
    server.get(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          response: {
            200: getAllExportsResponseSchema,
          },
        },
      },
      getAllExportsHandler
    );
  
    // Get export by ID
    server.get(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getExportParamsSchema,
          response: {
            200: exportResponseSchema,
          },
        },
      },
      getExportHandler
    );
  
    // Update export
    server.put(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getExportParamsSchema,
          body: updateExportSchema,
          response: {
            200: exportResponseSchema,
          },
        },
      },
      updateExportHandler
    );
  
    // Delete export
    server.delete(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getExportParamsSchema,
          response: {
            200: z.object({
              message: z.string(),
            }),
          },
        },
      },
      deleteExportHandler
    );
  }
  