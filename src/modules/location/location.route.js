// ✅ location.route.js
import {
    createLocationHandler,
    getAllLocationsHandler,
    getLocationHandler,
    updateLocationHandler,
    deleteLocationHandler,
    getAllLocationInfoHandler,
    getLocationHandlerOverall
  } from "./location.controller.js";
  import {
    createLocationSchema,
    locationResponseSchema,
    getLocationParamsSchema,
    updateLocationSchema,
    getAllLocationInfoResponseSchema,
    deleteLocationResponseSchema
  } from "./location.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function locationRoutes(server) {
    // 🔐 Protected: Only authenticated admin can create
    server.post(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          body: createLocationSchema,
          response: {
            201: locationResponseSchema,
          },
        },
      },
      createLocationHandler
    );
  
    // 🔐 Protected: Only admin
    server.get(
      "/",
      {
        preHandler: [server.authenticate],
      },
      getAllLocationsHandler
    );

    // 🔐 Protected: Only admin
    server.get(
      "/overall",
      {
        preHandler: [server.authenticate],
      },
      getLocationHandlerOverall
    );
  
    // 🔐 Protected: Only admin
    server.get(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getLocationParamsSchema,
          response: {
            200: locationResponseSchema,
          },
        },
      },
      getLocationHandler
    );
  
    // 🔐 Protected: Only admin
    server.put(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getLocationParamsSchema,
          body: updateLocationSchema,
          response: {
            200: locationResponseSchema,
          },
        },
      },
      updateLocationHandler
    );
  
    // 🔐 Protected: Only admin
    server.delete(
      "/:id",
      {
        preHandler: [server.authenticate],
        schema: {
          params: getLocationParamsSchema,
          response: {
            200: deleteLocationResponseSchema    },
            },
      },
      deleteLocationHandler
    );
  
    // ✅ Optional: open or you can also protect with server.authenticate
    server.get(
      "/info",
      {
        schema: {
          response: {
            200: getAllLocationInfoResponseSchema,
          },
        },
      },
      getAllLocationInfoHandler
    );
  }
  