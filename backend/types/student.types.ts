import { z } from "zod";

export const studentCreateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required"),

  email: z
    .email({error:"Invalid Email"}),

  grade: z
    .string()
    .trim()
    .min(1, "Grade is required"),

  enrollmentDate: z.coerce.date({error:"Valid Date Required"}),
});
export type CreateStudentType = z.infer<typeof studentCreateSchema>;

export const StudentUpdateSchema = z.object({
    id:z.string({error:"Invaild Student Id"}).trim().min(24),
    data:studentCreateSchema.partial(),
});
export const deleteStudentSchema = z.object({
    id:z.string({error:"Invaild Student Id"}).trim().min(24)
})
