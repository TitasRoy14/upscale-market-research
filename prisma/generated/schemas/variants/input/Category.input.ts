import { z } from 'zod';

// prettier-ignore
export const CategoryInputSchema = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    subCategory: z.array(z.unknown()).array(),
    createdAt: z.date(),
    updatedAt: z.date(),
    report: z.array(z.unknown()).array()
}).strict();

export type CategoryInputType = z.infer<typeof CategoryInputSchema>;
