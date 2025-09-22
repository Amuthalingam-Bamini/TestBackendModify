import {
  uploadImportSchema,
  getImportParamsSchema,
  importResponseSchema,
  importListResponseSchema,
} from "./import.schema.js";
import { z } from "zod/v4";
import { uploadImportHandler, downloadImportHandler, listImportsHandler,deleteImportHandler } from "./import.controller.js";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function importRoutes(server) {
  // Upload Excel
  server.post(
    "/upload",
    {
      preHandler: [server.authenticate],
      schema: {
        body: uploadImportSchema,
        response: {
          201: importResponseSchema,
        },
      },
    },
    uploadImportHandler
  );

  // Download Excel
  server.get(
    "/download/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getImportParamsSchema,
      },
    },
    downloadImportHandler
  );

  // List all uploads
  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: importListResponseSchema,
        },
      },
    },
    listImportsHandler
  );

  // Delete import file
  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getImportParamsSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    deleteImportHandler
  );
}
