import {
    createDiscountHandler,
    getAllDiscountsHandler,
    getDiscountHandler,
    updateDiscountHandler,
    deleteDiscountHandler,
  } from "./discount.controller.js";
  import {
    createDiscountSchema,
    discountResponseSchema,
    getAllDiscountsResponseSchema,
    getDiscountParamsSchema,
    updateDiscountSchema,
    deleteDiscountResponseSchema,
  } from "./discount.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function discountRoutes(server) {
    // Create discount
    server.post(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          body: createDiscountSchema,
          response: {
            201: discountResponseSchema,
          },
        },
      },
      createDiscountHandler
    );

    // Get all discounts
    server.get(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          response: {
            200: getAllDiscountsResponseSchema,
          },
        },
      },
      getAllDiscountsHandler
    );

    // Get discount by id
    server.get(
      "/:id",
      {
        schema: {
          params: getDiscountParamsSchema,
          response: {
            200: discountResponseSchema,
          },
        },
      },
      getDiscountHandler
    );

    // Update discount by id
    server.put(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getDiscountParamsSchema,
          body: updateDiscountSchema,
          response: {
            200: discountResponseSchema,
          },
        },
      },
      updateDiscountHandler
    );

    // Delete discount by id
    server.delete(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getDiscountParamsSchema,
          response: {
            200: deleteDiscountResponseSchema,
          },
        },
      },
      deleteDiscountHandler
    );
  }
  
  