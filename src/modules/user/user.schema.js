import { z } from "zod/v4";

const roleEnum = z.enum(["ADMIN", "CASHIER", "STORE_MANAGER"]);

// Common fields shared across schemas
const userCore = {
  email: z
    .string({
      required_error: "Email is required",
      invalid_type_error: "Email must be a valid email address",
    })
    .email(),
  name: z.string().nullable().optional(),
  role: roleEnum.nullable().optional(),
  profileImage: z.string().url().nullable().optional(),
};

// Schema for creating a user
const createUserSchema = z.object({
  ...userCore,
  password: z.string({
    required_error: "Password is required",
  }).min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Must include at least one uppercase letter")
  .regex(/[0-9]/, "Must include at least one number"),
  role: roleEnum.nullable().optional(),
});

// Schema for updating a user (all fields optional)
const updateUserSchema = z.object({
  email: z.string().email().nullable().optional(),
  name: z.string().nullable().optional(),
  password: z.string().min(6).nullable().optional(),
  role: roleEnum.nullable().optional(),
  profileImage: z.string().url().nullable().optional(),
});

// Schema for path parameters like `:id`
const getUserParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Schema for user response
const createUserResponseSchema = z.object({
  id: z.number(),
  ...userCore,
  role: roleEnum.nullable().optional(),
});

// Schema for response of getAllUsers — an array of user objects
const getAllUsersResponseSchema = z.array(createUserResponseSchema);

// Schema for delete response
const deleteUserResponseSchema = z.object({
  message: z.string(),
});

// Login schema
const loginSchema = z.object({
  email: z
    .string({
      required_error: "Email is required",
      invalid_type_error: "Email is not valid"
    })
    .email(),
  password: z.string()
})

// Login response schema
const loginResponseSchema = z.object({
  accessToken: z.string(),
  user: z.object({
    id: z.number(),
    email: z.string().email(),
    role: roleEnum,
  }),
});


const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

const resetPasswordSchema = z.object({
  token: z.string(),
  newPassword: z.string().min(8),
});

const changePasswordSchema = z.object({
  oldPassword: z.string().min(6),
  newPassword: z.string().min(8),
  confirmPassword: z.string().min(8),
});

const changePasswordResponseSchema = z.object({
  message: z.string(),
});

const updateCashierSettingsSchema = z.object({
  name: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  password: z.string().min(8).nullable().optional(),
  username: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
});

// Exports
export {
  createUserSchema,
  updateUserSchema,
  getUserParamsSchema,
  createUserResponseSchema,
  getAllUsersResponseSchema,
  deleteUserResponseSchema,
  loginSchema,
  loginResponseSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  changePasswordResponseSchema,
  updateCashierSettingsSchema,
};
