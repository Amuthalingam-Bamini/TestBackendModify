import {
  createRoleSchema,
  roleResponseSchema,
  getAllRolesResponseSchema,
  getRoleParamsSchema,
  updateRoleSchema,
  deleteRoleResponseSchema
} from "./employeeRole.schema.js";
import { z } from "zod/v4";
import {
  createRoleHandler,
  getAllRolesHandler,
  getRoleHandler,
  updateRoleHandler,
  deleteRoleHandler,
} from "./employeeRole.controller.js";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function roleRoutes(server) {
  server.post(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        body: createRoleSchema,
        response: {
          201: roleResponseSchema,
        },
      },
    },
    createRoleHandler,
  );

  server.get(
    "/",
    {
      preHandler: [server.authenticate],
      schema: {
        response: {
          200: getAllRolesResponseSchema,
        },
      },
    },
    getAllRolesHandler,
  );

  server.get(
    "/:id",
    {
      schema: {
        params: getRoleParamsSchema,
        response: {
          200: roleResponseSchema,
        },
      },
    },
    getRoleHandler,
  );

  server.put(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getRoleParamsSchema,
        body: updateRoleSchema,
        response: {
          200: roleResponseSchema,
        },
      },
    },
    updateRoleHandler,
  );

  server.delete(
    "/:id",
    {
      preHandler: [server.authenticate],
      schema: {
        params: getRoleParamsSchema,
        response: {
          200: deleteRoleResponseSchema,
        },
      },
    },
    deleteRoleHandler
  );
  
}

