import {
    createCategoryHandler,
    getAllCategoriesHandler,
    getCategoryHandler,
    updateCategoryHandler,
    deleteCategoryHandler,
    getMenuInfoHandler,
    getAllVariationInfoHandler 
  } from "./category.controller.js";
  
  import {
    createCategorySchema,
    categoryResponseSchema,
    getAllCategoriesResponseSchema,
    getCategoryParamsSchema,
    updateCategorySchema,
    getAllVariationsResponseSchema,
  } from "./category.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function categoryRoutes(server) {
    // Create category
    server.post(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          body: createCategorySchema,
          response: {
            201: categoryResponseSchema,
          },
        },
      },
      createCategoryHandler
    );
  
    // Get all categories
    server.get(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          response: {
            200: getAllCategoriesResponseSchema,
          },
        },
      },
      getAllCategoriesHandler
    );
  
    // Get category by ID
    server.get(
      "/:id",
      {
        preHandler: [server.authenticate, server.isAdmin],
        schema: {
          params: getCategoryParamsSchema,
          response: {
            200: categoryResponseSchema,
          },
        },
      },
      getCategoryHandler
    );

    // Update category by ID
    server.put(
      "/:id",
      {
        preHandler: [server.authenticate, server.isAdmin],
        schema: {
          params: getCategoryParamsSchema,
          body: updateCategorySchema,
          response: {
            200: categoryResponseSchema,
          },
        },
      },
      updateCategoryHandler
    );

    // Delete category by ID
    server.delete(
      "/:id",
      {
        preHandler: [server.authenticate, server.isAdmin],
        schema: {
          params: getCategoryParamsSchema,
          response: {
            200: z.object({
              message: z.string(),
            }),
          },
        },
      },
      deleteCategoryHandler
    );

    server.get(
      "/menu-info",
      {
        preHandler: [server.authenticate], // optional: remove if public
        schema: {
          response: {
            200: z.array(
              z.object({
                categoryId: z.number(),
                categoryName: z.string(),
                items: z.array(
                  z.object({
                    itemId: z.number(),
                    itemName: z.string(),
                    price: z.number(),
                    variations: z.array(
                      z.object({
                        variationId: z.number(),
                        name: z.string(),
                        // price: z.number(),
                      })
                    ),
                  })
                ),
              })
            ),
          },
        },
      },
      getMenuInfoHandler
    );

    server.get(
      "/variation-info",
      {
        preHandler: [server.authenticate], // Secure route
        schema: {
          response: {
            200: getAllVariationsResponseSchema,
          },
        },
      },
      getAllVariationInfoHandler
    );
  }
  
  