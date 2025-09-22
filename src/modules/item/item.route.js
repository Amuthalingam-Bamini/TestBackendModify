import {
  createItemSchema,
  itemResponseSchema,
  getItemParamsSchema,
  updateItemSchema,
  lowStockVariationResponseSchema,
  expiredVariationResponseSchema,
  inactiveItemSchema,
  dashboardResponseSchema,
  inventoryItemSchema
} from './item.schema.js';
import {
  createItemHandler,
  getAllItemsHandler,
  getItemHandler,
  updateItemHandler,
  deleteItemHandler,
  getItemsForAdminDashboard,
  getInventoryManagementStockHandler,
  getLowStockVariationsHandler ,
  getExpiredVariationsHandler,
  getInactiveItemsHandler
} from './item.controller.js';
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function itemRoutes(server) {

    server.get(
        '/dashboard',
        {
          preHandler: [server.authenticate],
          schema: {
            response: {
              200: dashboardResponseSchema,
            },      
          }
        },
        getItemsForAdminDashboard
      );
  // Create item
  server.post(
    '/',
    {
      preHandler: [server.authenticate],
      schema: {
        body: createItemSchema,
        response: {
          201: itemResponseSchema,
        },
      },
    },
    createItemHandler
  );

  // Get all items
  server.get(
    '/',
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: z.array(itemResponseSchema),
        },
      },
    },
    getAllItemsHandler
  );

  // Get item by ID
  server.get(
    '/:id',
    {
      schema: {
        params: getItemParamsSchema,
        response: {
          200: itemResponseSchema,
        },
      },
    },
    getItemHandler
  );

  // Update item by ID
  server.put(
    '/:id',
    {
      schema: {
        params: getItemParamsSchema,
        body: updateItemSchema,
        response: {
          200: itemResponseSchema,
        },
      },
    },
    updateItemHandler
  );

  // Delete item by ID
  server.delete(
    '/:id',
    {
      preHandler: [server.authenticate],
      schema: {
        params: getItemParamsSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    deleteItemHandler
  );
 
  // ✅ Inventory Management Route
  server.withTypeProvider()
  .get('/inventory_stock', {
    schema: {
      response: {
        200: z.array(inventoryItemSchema)
      }
    }
  }, getInventoryManagementStockHandler);


  server.get(
    '/low-stock-variations',
    {
      preHandler: [server.authenticate],
      schema: {
        querystring: z.object({
          threshold: z.number().default(10),
        }),
        response: {
          200: z.array(lowStockVariationResponseSchema),
        },
      },
    },
    getLowStockVariationsHandler
  );

  server.get(
    '/expired',
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: z.array(expiredVariationResponseSchema),
        },
      },
    },
    getExpiredVariationsHandler
  );

  server.get(
    '/inactive-items',
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: z.array(inactiveItemSchema),
        },
      },
    },
    getInactiveItemsHandler
  );
}


