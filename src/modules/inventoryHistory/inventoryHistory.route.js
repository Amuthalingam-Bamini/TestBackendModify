// src/modules/inventoryHistory/inventoryHistory.route.js
import {
    createInventoryHistoryHandler,
    getAllInventoryHistoriesHandler,
    getInventoryHistoryByIdHandler,
    updateInventoryHistoryHandler,
    deleteInventoryHistoryHandler,
    getInventoryAdjustmentInfoHandler,
    getDashboardSummaryHandler ,
    getAllStockHandler
  } from "./inventoryHistory.controller.js";
  
  import {
    createInventoryHistorySchema,
    inventoryHistoryResponseSchema,
    getAllInventoryHistoriesResponseSchema,
    getInventoryHistoryParamsSchema,
    updateInventoryHistorySchema,
    getInventoryAdjustmentInfoResponseSchema,
    dashboardSummarySchema,
    getAllStockResponseSchema,
  } from "./inventoryHistory.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function inventoryHistoryRoutes(server) {
    server.post("/", {
      schema: {
        body: createInventoryHistorySchema,
        response: {
          201: inventoryHistoryResponseSchema,
        },
      },
    }, createInventoryHistoryHandler);
  
    server.get("/", {
      schema: {
        response: {
          200: getAllInventoryHistoriesResponseSchema,
        },
      },
    }, getAllInventoryHistoriesHandler);
  
    server.get("/:id", {
      schema: {
        params: getInventoryHistoryParamsSchema,
        response: {
          200: inventoryHistoryResponseSchema,
        },
      },
    }, getInventoryHistoryByIdHandler);
  
    server.put("/:id", {
      schema: {
        params: getInventoryHistoryParamsSchema,
        body: updateInventoryHistorySchema,
        response: {
          200: inventoryHistoryResponseSchema,
        },
      },
    }, updateInventoryHistoryHandler);
  
    server.delete("/:id", {
      schema: {
        params: getInventoryHistoryParamsSchema,
        response: { 200: { type: "object", properties: { message: { type: "string" } } } },
      },
    }, deleteInventoryHistoryHandler);

    server.get(
      "/inventory-adjustments",
      {
        schema: {
          response: {
            200: getInventoryAdjustmentInfoResponseSchema
          }
        }
      },
      getInventoryAdjustmentInfoHandler
    );

    server.get(
      "/summary",
      {
        onRequest: [server.authenticate], // 🔐 Require authentication
        schema: {
          response: {
            200: dashboardSummarySchema,
          },
        },
      },
      getDashboardSummaryHandler
    );

    server.get(
      "/stock",
      {
        onRequest: [server.authenticate], // 🔐 require authentication
        schema: {
          response: {
            200: getAllStockResponseSchema,
          },
        },
      },
      getAllStockHandler
    );
  }

  