import {
    createVendorHandler,
    getAllVendorsHandler,
    getVendorHandler,
    updateVendorHandler,
    deleteVendorHandler,
    vendorPurchaseOrdersInfoHandler
  } from "./vendor.controller.js";
  
  import {
    createVendorSchema,
    vendorResponseSchema,
    getVendorParamsSchema,
    updateVendorSchema,
    deleteVendorResponseSchema,
    vendorPurchaseOrdersInfoSchema,
  } from "./vendor.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function vendorRoutes(server) {
    server.post(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          body: createVendorSchema,
          response: {
            201: vendorResponseSchema,
          },
        },
      },
      createVendorHandler
    );
  
    server.get(
      "/",
      {
        preHandler: [server.authenticate], 
        schema: {
          response: {
            200: z.array(vendorResponseSchema)
            },
          },
        },
      getAllVendorsHandler
    );
    
    server.get(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getVendorParamsSchema,
          response: {
            200: vendorResponseSchema,
          },
        },
      },
      getVendorHandler
    );
  
    server.put(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getVendorParamsSchema,
          body: updateVendorSchema,
          response: {
            200: vendorResponseSchema,
          },
        },
      },
      updateVendorHandler
    );
  
    server.delete(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getVendorParamsSchema,
          response: {
            200: deleteVendorResponseSchema,
          },
        },
      },
      deleteVendorHandler
    );

    server.get(
      "/purchase-orders-info/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getVendorParamsSchema,
          response: {
            200: vendorPurchaseOrdersInfoSchema,
          },
        },
      },
      vendorPurchaseOrdersInfoHandler
    );
  }
  
  