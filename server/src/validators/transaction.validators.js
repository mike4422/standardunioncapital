import { z } from "zod";


export const transferSchema = z.object({
body: z.object({
toAccountNumber: z.string().min(8),
amount: z.number().positive(),
description: z.string().optional(),
}),
});