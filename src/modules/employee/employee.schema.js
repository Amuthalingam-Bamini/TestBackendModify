// ✅ Zod Schema Changes (employee.schema.js)
import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});


const employeeCore = {
  email: z.email().nullable().optional(),
  username: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  roleId: z.number().nullable().optional(),
  userId: z.number().nullable().optional(),
  phoneNumber: z.string().nullable().optional(),
  dob: z.union([isoDateString, z.date()]).nullable().optional(),
  dateOfJoining: z.union([isoDateString, z.date()]).nullable().optional(),
  gender: z.string().nullable().optional(),
};

const createEmployeeSchema = z.object({ ...employeeCore });
const updateEmployeeSchema = z.object({ ...employeeCore });

const getEmployeeParamsSchema = z.object({ id: z.string().regex(/\d+/) });
const employeeResponseSchema = z.object({ id: z.number(), ...employeeCore, createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
});
const getAllEmployeesResponseSchema = z.array(employeeResponseSchema);

const updateStoreManagerSchema = {
  body: z.object({
    name: z.string().min(2),
    email: z.email(),
    username: z.string().min(2),
    location: z.string().nullable().optional(),
    password: z.string().min(6).nullable().optional(),
    phoneNumber: z.string().nullable().optional(),
    dob: z.union([isoDateString, z.date()]).nullable().optional(),
    dateOfJoining: z.union([isoDateString, z.date()]).nullable().optional(),
    gender: z.string().nullable().optional(),
  })
};

const updateCashierProfileSchema = updateStoreManagerSchema;

const getStoreManagerProfileResponseSchema = z.object({
  message: z.string(),
  storeManagerProfileInfo: employeeResponseSchema,
});

// Export all schemas directly
export {
  createEmployeeSchema,
  updateEmployeeSchema,
  getEmployeeParamsSchema,
  employeeResponseSchema,
  getAllEmployeesResponseSchema,
  updateStoreManagerSchema,
  updateCashierProfileSchema,
  getStoreManagerProfileResponseSchema,
};
