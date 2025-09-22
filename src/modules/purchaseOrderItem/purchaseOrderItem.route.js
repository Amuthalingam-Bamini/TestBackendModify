import {
  poItemCreateBody,
  poItemResponse,
  poItemListResponse,
  poItemUpdateBody,
  poItemUrlParams,
  deleteResponseSchema,
} from './purchaseOrderItem.schema.js';
import { z } from 'zod/v4';
import {
  createPurchaseOrderItemHandler,
  getAllPurchaseOrderItemsHandler,
  getPurchaseOrderItemByIdHandler,
  updatePurchaseOrderItemHandler,
  deletePurchaseOrderItemHandler,
} from './purchaseOrderItem.controller.js';

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function purchaseOrderItemRoutes(server) {
  server.get(
    '/',
    {
      //preHandler: [server.authenticate],
      schema: {
        response: {
          200: poItemListResponse,
        },
      },
    },
    getAllPurchaseOrderItemsHandler
  );

  server.get(
    '/:id',
    {
      //preHandler: [server.authenticate],
      schema: {
        params: poItemUrlParams,
        response: {
          200: poItemResponse,
        },
      },
    },
    getPurchaseOrderItemByIdHandler
  );

  server.post(
    '/',
    {
      //preHandler: [server.authenticate],
      schema: {
        body: poItemCreateBody,
        response: {
          201: poItemResponse,
        },
      },
    },
    createPurchaseOrderItemHandler
  );

  server.put(
    '/:id',
    {
      //preHandler: [server.authenticate],
      schema: {
        params: poItemUrlParams,
        body: poItemUpdateBody,
        response: {
          200: poItemResponse,
        },
      },
    },
    updatePurchaseOrderItemHandler
  );

  server.delete(
    '/:id',
    {
      //preHandler: [server.authenticate],
      schema: {
        params: poItemUrlParams,
        response: {
          200: deleteResponseSchema,
        },
      },
    },
    deletePurchaseOrderItemHandler
  );
}

