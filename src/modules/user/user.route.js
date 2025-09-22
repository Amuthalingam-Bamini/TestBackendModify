import {
  loginSchema,
  loginResponseSchema,
  createUserSchema,
  createUserResponseSchema,
  getUserParamsSchema,
  updateUserSchema,
  changePasswordSchema,
  changePasswordResponseSchema,
  updateCashierSettingsSchema,
} from "./user.schema.js";
import {
  logoutHandler,
  loginHandler,
  registerUserHandler,
  createUserHandler,
  getAllUsersHandler,
  getUserHandler,
  updateUserHandler,
  deleteUserHandler,
  changePasswordHandler,
  updateCashierSettingsHandler
} from "./user.controller.js";
import { forgotPasswordHandler } from './user.controller.js';
import { resetPasswordHandler } from './user.controller.js';
import { z } from "zod/v4";
/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function userRoutes(server) {
  server.put(
    "/change-password",
    {
      preHandler: [server.authenticate], // ensure user is logged in
      schema: {
        body: changePasswordSchema,
        response: {
          200: changePasswordResponseSchema,
        },
      },
    },
    changePasswordHandler
  );
  server.post('/forgot-password', forgotPasswordHandler);
  server.post('/reset-password', resetPasswordHandler);

  server.delete('/logout', logoutHandler);

  // Login route
  server.post(
    "/login",
    {
      schema: {
        body: loginSchema,
        response: {
          201: loginResponseSchema,
        },
      },
    },
    loginHandler
  );

  // Create user
  server.post(
    "/",
    {
      //preHandler: [server.authenticate, server.isAdmin],
      schema: {
        body: createUserSchema,
        response: {
          201: createUserResponseSchema,
        },
      },
    },
    createUserHandler
  );

  // Get all users
  server.get(
    "/",
    {
      preHandler: [server.authenticate], // Middleware to protect route
      schema: {
        response: {
          200: z.array(createUserResponseSchema),
        },
      },
    },
    getAllUsersHandler
  );

  // Get user by ID
  server.get(
    "/:id",
    {
      schema: {
        params: getUserParamsSchema,
        response: {
          200: createUserResponseSchema,
        },
      },
    },
    getUserHandler
  );

  // Update user by ID
  server.put(
    "/:id",
    {
      schema: {
        params: getUserParamsSchema,
        body: updateUserSchema,
        response: {
          200: createUserResponseSchema,
        },
      },
    },
    updateUserHandler
  );

  // Delete user by ID
  server.delete(
    "/:id",
    {
      schema: {
        params: getUserParamsSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
      },
    },
    deleteUserHandler
  );

  server.put(
    "/cashier/settings",
    {
      preHandler: [server.authenticate], // only logged-in users
      schema: {
        body: updateCashierSettingsSchema,
        response: {
          200: z.object({
            message: z.string(),
            user: createUserResponseSchema,
            employee: z.object({}), // basic confirmation
          }),
        },
      },
    },
    updateCashierSettingsHandler
  );

}

//export default userRoutes;
