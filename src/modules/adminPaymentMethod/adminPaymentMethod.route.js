// ✅ src/modules/adminPaymentMethod/adminPaymentMethod.route.js
import {
    createAdminPaymentMethodHandler,
    getAllAdminPaymentMethodsHandler,
    getAdminPaymentMethodByIdHandler,
    updateAdminPaymentMethodHandler,
    deleteAdminPaymentMethodHandler,
  } from "./adminPaymentMethod.controller.js";
  import {
    createAdminPaymentMethodSchema,
    adminPaymentMethodResponseSchema,
  } from "./adminPaymentMethod.schema.js";
  import { z } from "zod/v4";
  
  export default async function adminPaymentMethodRoutes(server) {
    server.post(
      "/",
      {
        preHandler: [server.authenticate],
        schema: {
          body: createAdminPaymentMethodSchema,
          response: { 201: adminPaymentMethodResponseSchema },
        },
      },
      createAdminPaymentMethodHandler
    );
  
    server.get("/", { preHandler: [server.authenticate] }, getAllAdminPaymentMethodsHandler);
  
    server.get("/:id", { preHandler: [server.authenticate] }, getAdminPaymentMethodByIdHandler);
  
    server.put("/:id", { preHandler: [server.authenticate] }, updateAdminPaymentMethodHandler);
  
    server.delete("/:id", { preHandler: [server.authenticate] }, deleteAdminPaymentMethodHandler);
  }