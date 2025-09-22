import { createTax, getAllTaxes, getTaxById, updateTaxById, deleteTaxById } from "./tax.controller.js";
import {
  createTaxSchema,
  updateTaxSchema,
  getTaxParamsSchema,
  taxResponseSchema,
  getAllTaxesResponseSchema,
  deleteTaxResponseSchema,
} from './tax.schema.js';
import { z } from "zod/v4";


export async function taxRoutes(server) {
  server.post(
    "/",
    {
      preHandler: [server.authenticate, server.isAdmin],
      schema: {
        body: createTaxSchema,
        response: {
          201: taxResponseSchema,
        },
      },
    },
    createTax
  );

  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
          response: {
            200: getAllTaxesResponseSchema,
        },
      },
    },
    getAllTaxes
  );

  server.get(
    "/:id",
    {
      preHandler: [server.authenticate, server.isAdmin],
      schema: {
        params: getTaxParamsSchema,
        response: {
          200: taxResponseSchema,
          404: {
            type: "object",
            properties: { message: { type: "string" } },
          },
        },
      },
    },
    getTaxById
  );

  server.put(
    "/:id",
    {
      preHandler: [server.authenticate, server.isAdmin],
      schema: {
        params: getTaxParamsSchema,
        body: updateTaxSchema,
        response: {
          200: taxResponseSchema,
          404: {
            type: "object",
            properties: { message: { type: "string" } },
          },
        },
      },
    },
    updateTaxById
  );

  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate, server.isAdmin],
      schema: {
        params: getTaxParamsSchema,
        response: {
          200: deleteTaxResponseSchema,
          404: {
            type: "object",
            properties: { message: { type: "string" } },
          },
        },
      },
    },
    deleteTaxById
  );
}

