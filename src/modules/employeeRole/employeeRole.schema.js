import { z } from "zod/v4";


const createRoleSchema = z.object({
  role: z.string({ required_error: "Role name is required" }),
  permissions: z.array(z.string()).min(1, "At least one permission is required"),
});

const updateRoleSchema = z.object({
  role: z.string().nullable().optional(),
  permissions: z.array(z.string()).nullable().optional(),
});

const getRoleParamsSchema = z.object({
  id: z.string().regex(/^\d+$/),
});

const roleResponseSchema = z.object({
  id: z.number(),
  role: z.string(),
  permissions: z.array(z.string()),
});

const getAllRolesResponseSchema = z.array(roleResponseSchema);

const deleteRoleResponseSchema = z.object({
  message: z.string(),
});


// Export all schemas directly
export {
  createRoleSchema,
  updateRoleSchema,
  getRoleParamsSchema,
  roleResponseSchema,
  getAllRolesResponseSchema,
  deleteRoleResponseSchema
};
