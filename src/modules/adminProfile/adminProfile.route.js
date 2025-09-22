import {
  createAdminProfileSchema,
  adminProfileResponseSchema,
  getAllAdminProfilesResponseSchema,
  getAdminProfileParamsSchema,
  updateAdminProfileSchema,
  deleteAdminProfileResponseSchema,
  getAdminProfileByUserIdParamsSchema,
} from "./adminProfile.schema.js";
import {
  createAdminProfileHandler,
  getAllAdminProfilesHandler,
  getAdminProfileHandler,
  updateAdminProfileHandler,
  deleteAdminProfileHandler,
  getAdminProfileByUserIdHandler
} from "./adminProfile.controller.js";
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function adminProfileRoutes(server) {
  // ✅ Create
  server.post(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        body: createAdminProfileSchema,
        response: { 201: adminProfileResponseSchema },
      },
    },
    createAdminProfileHandler
  );

  // ✅ Get All
  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: { response: { 200: getAllAdminProfilesResponseSchema } },
    },
    getAllAdminProfilesHandler
  );

  // ✅ Get One
  server.get(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getAdminProfileParamsSchema,
        response: { 200: adminProfileResponseSchema },
      },
    },
    getAdminProfileHandler
  );

  // ✅ Update
  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getAdminProfileParamsSchema,
        body: updateAdminProfileSchema,
        response: { 200: adminProfileResponseSchema },
      },
    },
    updateAdminProfileHandler
  );

  // ✅ Delete
  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getAdminProfileParamsSchema,
        response: { 200: deleteAdminProfileResponseSchema },
      },
    },
    deleteAdminProfileHandler
  );

  server.get(
    "/user/:userId",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getAdminProfileByUserIdParamsSchema,
        response: { 200: adminProfileResponseSchema },
      },
    },
    getAdminProfileByUserIdHandler
  );
}
