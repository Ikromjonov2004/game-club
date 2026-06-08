import { z } from "zod";

export const patientSchema = z.object({
  firstName: z
    .string()
    .min(2, "Ism kamida 2 ta belgidan iborat bo'lishi shart!")
    .max(20, "Ism uzunligi 20 ta belgidan oshmasligi shart!"),
  lastName: z
    .string()
    .min(2, "Familiya kamida 2 ta belgidan iborat bo'lishi shart!")
    .max(20, "Familiya uzunligi 20 ta belgidan oshmasligi shart!"),
  age: z
    .number("Raqam bo'lishi shart!")
    .min(1, "Yosh kamida 1 bo'lishi shart!")
    .max(120, "Yosh 120 dan oshmasligi shart!"),
  diseaseType: z
    .string()
    .min(2, "Kasallik turi kamida 2 ta belgidan iborat bo'lishi shart!")
    .max(50, "Kasallik turi uzunligi 50 ta belgidan oshmasligi shart!"),
  diseasePrice: z
    .number()
    .min(0, "Narx 0 dan kam bo'lmasligi shart!"),
  appointmentDate: z.string().optional(),
  notes: z.string().optional(),
});

export type TPatient = z.infer<typeof patientSchema>;

export type PatientWithId = TPatient & {
  id: string;
};
